# dub_script.py
# Complete updated file (replace your existing dub_script.py with this)
import os
import asyncio
import argparse
import logging
from pathlib import Path
import whisper
import requests
from moviepy.editor import VideoFileClip
from moviepy.config import change_settings
from gtts import gTTS
from googletrans import Translator
from pydub import AudioSegment
from pydub.effects import speedup
import tempfile
import time
import subprocess
import shlex
import sys

# Ensure stdout uses UTF-8 so prints of unicode do not crash on Windows consoles
try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

# ---------- Configuration ----------
FFMPEG_PATH = os.environ.get("C:\ffmpeg-7.1.1-essentials_build\bin\ffmpeg.exe", "ffmpeg")  # set to your ffmpeg exe if needed
IMAGEMAGICK_BINARY = r"C:\Program Files\ImageMagick-7.1.1-Q16\magick.exe"
# Optional: if you have local font files, map family name -> path
FONT_PATHS = {
    # Example: "Noto Sans Devanagari": r"C:\fonts\NotoSansDevanagari-Regular.ttf"
}

# ---------- Logging ----------
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ---------- Globals ----------
whisper_model = None
translator = Translator()

# Language -> fallback font family name
FONT_FAMILY_PER_LANG = {
    "hi": "Noto Sans Devanagari",
    "mr": "Noto Sans Modi",
    "bn": "Noto Sans Bengali",
    "gu": "Noto Sans Gujarati",
    "pa": "Noto Sans Gurmukhi",
    "or": "Noto Sans Oriya",
    "ta": "Noto Sans Tamil",
    "te": "Noto Sans Telugu",
    "kn": "Noto Sans Kannada",
    "ml": "Noto Sans Malayalam",
    "ja": "Noto Sans JP",
    "ko": "Noto Sans KR",
    "zh": "Noto Sans SC",
    "default": "Noto Sans"
}

if os.path.exists(IMAGEMAGICK_BINARY):
    try:
        change_settings({"IMAGEMAGICK_BINARY": IMAGEMAGICK_BINARY})
        logger.info(f"ImageMagick configured: {IMAGEMAGICK_BINARY}")
    except Exception:
        pass

# ---------- Helpers ----------
def load_whisper_model():
    global whisper_model
    try:
        logger.info("Loading Whisper model (base)...")
        whisper_model = whisper.load_model("base")
        logger.info("Whisper model loaded successfully.")
    except Exception as e:
        logger.error(f"Failed to load Whisper model: {e}")
        raise

def format_ass_time(seconds: float) -> str:
    """
    ASS time format: H:MM:SS.cc  (centiseconds)
    e.g. 0:00:05.12
    """
    hours = int(seconds // 3600)
    minutes = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    centis = int(round((seconds - int(seconds)) * 100))
    # ensure centis two digits
    return f"{hours}:{minutes:02d}:{secs:02d}.{centis:02d}"

def format_srt_time(seconds: float) -> str:
    hours = int(seconds // 3600)
    minutes = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    millis = int((seconds % 1) * 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{millis:03d}"

def choose_font_for_language(lang_code: str) -> str:
    return FONT_FAMILY_PER_LANG.get(lang_code.lower(), FONT_FAMILY_PER_LANG["default"])

def safe_ass_path_for_ffmpeg(path: str) -> str:
    """
    Return a path string suitable to embed into ffmpeg ass='...' filter on Windows.
    Strategy:
      - convert backslashes to forward slashes
      - escape colon in drive letter with backslash: 'C\:/path...' -> ffmpeg likes 'C\:/...'
      - wrap in single quotes when used by ffmpeg filter argument
    """
    ab = os.path.abspath(path)
    forward = ab.replace("\\", "/")

    if len(forward) >= 2 and forward[1] == ":":
        forward = forward[0] + "\\:" + forward[2:]
    return forward

def create_ass_file(subtitle_segments, ass_path, video_width=1280, video_height=720, lang_code="default", font_size=None):
    """
    Create a proper .ass file with a style that includes a semi-opaque black background
    inside the subtitle box (BackColour in ASS style).
    Returns the path (ass_path).
    """
  
    font_family = choose_font_for_language(lang_code)
    # if user specified font file path exist, prefer it (libass may pick system font)
    font_file = FONT_PATHS.get(font_family)
    font_use = font_family if font_file is None else font_file

    # default font size heuristics based on resolution
    if font_size is None:
        # scale font by width (approx)
        if video_width >= 1920:
            font_size = 64
        elif video_width >= 1280:
            font_size = 48
        else:
            font_size = 36

    # PlayResX/PlayResY should match video for libass scaling
    header = [
        "[Script Info]",
        "ScriptType: v4.00+",
        f"PlayResX: {int(video_width)}",
        f"PlayResY: {int(video_height)}",
        "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, "
        "Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
        # PrimaryColour &H00RRGGBB with &H00FFFFFF white text, BackColour uses &HAA000000 for semi-opaque black
        f"Style: Default,{font_use},{font_size},&H00FFFFFF,&H00000000,&H00000000,&HAA000000,0,0,0,0,100,100,0,0,3,2,0,2,30,30,40,1",
        "",
        "[Events]",
        "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"
    ]

    # Create folder if doesn't exist
    os.makedirs(os.path.dirname(ass_path), exist_ok=True)

    # Build body with properly formatted ASS times and escaped text
    body_lines = []
    for seg in subtitle_segments:
        start = format_ass_time(seg["start"])
        end = format_ass_time(seg["end"])
        text = seg["text"] or ""
        # escape curly braces and backslashes; convert newline -> \N
        text = text.replace("\\", "\\\\").replace("{", "\\{").replace("}", "\\}")
        text = text.replace("\n", "\\N")
        # Write dialogue in v4+ style (Default)
        body_lines.append(f"Dialogue: 0,{start},{end},Default,,0,0,0,,{text}")

    # Write file with utf-8
    with open(ass_path, "w", encoding="utf-8") as f:
        f.write("\n".join(header + [""] + body_lines))

    logger.info(f"ASS file created: {ass_path} (style font={font_use}, size={font_size})")
    return ass_path

# ---------- Transcription / translation / formatting ----------
def transcribe_audio_with_timestamps(audio_path: str) -> dict:
    logger.info(f"Transcribing audio: {audio_path}")
    if whisper_model is None:
        raise RuntimeError("Whisper model not loaded.")
    result = whisper_model.transcribe(audio_path, verbose=False, word_timestamps=True)
    logger.info(f"Transcription completed with {len(result.get('segments', []))} segments")
    return result

def format_subtitle_text(text: str, max_chars_per_line: int = 42) -> str:
    if not text:
        return ""
    words = text.split()
    lines = []
    current_line = []
    cur_len = 0
    for w in words:
        extra = 1 if current_line else 0
        if cur_len + len(w) + extra > max_chars_per_line and current_line:
            lines.append(" ".join(current_line))
            current_line = [w]
            cur_len = len(w)
        else:
            current_line.append(w)
            cur_len += len(w) + extra
    if current_line:
        lines.append(" ".join(current_line))
    if len(lines) > 2:
        lines = lines[:2]
    return "\n".join(lines)

def create_subtitle_segments(transcription_result: dict, target_language: str) -> list:
    logger.info("Creating subtitle segments (translation)...")
    segments = transcription_result.get("segments", [])
    out = []
    for i, seg in enumerate(segments):
        start_time = seg.get("start", 0.0)
        end_time = seg.get("end", 0.0)
        original_text = seg.get("text", "").strip()
        if not original_text:
            continue
        translated_text = original_text
        try:
            translated = translator.translate(original_text, dest=target_language)
            translated_text = translated.text.strip()
        except Exception:
            # fallback: keep original
            translated_text = original_text
        formatted = format_subtitle_text(translated_text)
        out.append({"start": float(start_time), "end": float(end_time), "text": formatted})
    logger.info(f"Created {len(out)} subtitle segments")
    return out

def create_srt_file(subtitle_segments: list, output_path: str):
    logger.info(f"Creating SRT file: {output_path}")
    with open(output_path, "w", encoding="utf-8") as f:
        for i, seg in enumerate(subtitle_segments, start=1):
            f.write(f"{i}\n")
            f.write(f"{format_srt_time(seg['start'])} --> {format_srt_time(seg['end'])}\n")
            f.write(f"{seg['text']}\n\n")
    logger.info("SRT created")

def translate_text(text: str, target_language: str) -> str:
    logger.info(f"Translating to '{target_language}'...")
    if not text:
        return ""
    max_chunk = 1000
    chunks = [text[i:i+max_chunk] for i in range(0, len(text), max_chunk)]
    out = []
    for chunk in chunks:
        tries = 3
        for attempt in range(tries):
            try:
                trans = translator.translate(chunk, dest=target_language)
                out.append(trans.text.strip())
                break
            except Exception as e:
                if attempt == tries - 1:
                    raise
                time.sleep(1 + attempt)
    final = " ".join(out).strip()
    logger.info("Translation done")
    return final

def preprocess_text_for_language(text: str, language_code: str) -> str:
    if not text:
        return ""
    return " ".join(text.replace(",", ", ").replace(".", ". ").split())

def generate_dubbed_audio_enhanced(text: str, target_language: str, output_path: str, target_duration: float, use_male_voice: bool = True):
    logger.info(f"Generating dubbed audio in '{target_language}' -> {output_path}")
    if not text:
        raise ValueError("Cannot generate TTS from empty text")
    processed = preprocess_text_for_language(text, target_language)
    tts = gTTS(text=processed, lang=target_language, slow=False)
    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
        tmp_name = tmp.name
    tts.save(tmp_name)
    audio = AudioSegment.from_mp3(tmp_name)
    os.unlink(tmp_name)
    initial = len(audio) / 1000.0
    if initial > 0:
        speed_factor = initial / max(0.001, target_duration)
        speed_factor = max(0.5, min(2.0, speed_factor))
        if abs(speed_factor - 1.0) > 0.01:
            audio = speedup(audio, playback_speed=speed_factor)
    # pad or trim
    final_dur = len(audio) / 1000.0
    if final_dur < target_duration * 0.95:
        audio = audio + AudioSegment.silent(duration=(target_duration - final_dur) * 1000)
    if len(audio) / 1000.0 > target_duration:
        audio = audio[:int(target_duration * 1000)]
    audio.export(output_path, format="mp3")
    logger.info(f"Audio saved to {output_path}")

# ---------- FFmpeg combination (burn in ASS) ----------
def combine_video_with_audio_and_ass_subtitles(video_path: str, audio_path: str, ass_path: str, output_path: str):
    """
    Combine original video + new audio + burned-in ASS subtitles.
    ass_path must be a path to an existing .ass file.
    """
    if not os.path.exists(ass_path):
        raise FileNotFoundError(f"ASS file not found: {ass_path}")

    # ffmpeg expects correct escaping for the ass filter; build safe path
    safe = safe_ass_path_for_ffmpeg(ass_path)
    ass_filter = f"ass='{safe}'"

    cmd = [
        FFMPEG_PATH,
        "-y",
        "-i", video_path,
        "-i", audio_path,
        "-vf", ass_filter,
        "-map", "0:v:0",
        "-map", "1:a:0",
        "-c:v", "libx264",
        "-preset", "medium",
        "-crf", "23",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        output_path
    ]

    logger.info("Running ffmpeg to burn subtitles and mux audio")
    logger.debug("FFmpeg command: " + " ".join(shlex.quote(x) for x in cmd))

    # run and capture stderr for debugging
    proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    stdout = proc.stdout or ""
    stderr = proc.stderr or ""

    logger.debug("ffmpeg stdout length: %d", len(stdout))
    logger.debug("ffmpeg stderr length: %d", len(stderr))

    if proc.returncode != 0:
        logger.error("FFmpeg failed. Return code: %s", proc.returncode)
        logger.error("FFmpeg stderr:\n%s", stderr)
        raise RuntimeError(f"FFmpeg failed with code {proc.returncode}. See logs.")

    logger.info("Final video written to %s", output_path)
    return output_path

# ---------- High-level pipeline ----------
async def update_video_status(video_id: str, backend_url: str, status: str, progress: float = 0,
                              processing_stage: str = "", dubbed_video_path: str = None,
                              error_message: str = None):
    update_url = f"{backend_url}/api/videos/{video_id}/update-status"
    payload = {"status": status, "progress": progress, "processingStage": processing_stage}
    if dubbed_video_path:
        payload["dubbedVideoPath"] = dubbed_video_path
    if error_message:
        payload["errorMessage"] = error_message
    try:
        resp = requests.post(update_url, json=payload, timeout=30)
        if resp.status_code != 200:
            logger.error("Failed to update status: %s", resp.text)
    except Exception as e:
        logger.debug("update_video_status error: %s", e)

async def process_video_task(video_path: str, target_language: str, video_id: str, backend_url: str, use_male_voice: bool = True):
    temp_files = []
    output_dir = Path("outputs")
    output_dir.mkdir(exist_ok=True)

    try:
        logger.info("=" * 80)
        logger.info(f"PROCESSING: {video_id}")
        logger.info(f"Video: {video_path}")
        logger.info(f"Language: {target_language}")
        logger.info("=" * 80)

        if not os.path.exists(video_path):
            raise FileNotFoundError(f"Video not found: {video_path}")

        await update_video_status(video_id, backend_url, "processing", 10, "Audio Extraction")
        audio_wav = str(Path(video_path).with_suffix(".wav"))
        cmd = [FFMPEG_PATH, "-y", "-i", video_path, "-vn", "-acodec", "pcm_s16le", "-ar", "16000", "-ac", "1", audio_wav]
        subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        temp_files.append(audio_wav)

        with VideoFileClip(video_path) as vv:
            video_duration = vv.duration
            vw, vh = vv.w, vv.h

        await update_video_status(video_id, backend_url, "processing", 30, "Transcription")
        transcription_result = transcribe_audio_with_timestamps(audio_wav)
        original_text = transcription_result.get("text", "").strip()
        logger.info("ORIGINAL TRANSCRIPT (first 400 chars): %s", original_text[:400])

        if not original_text:
            raise ValueError("Transcription empty")

        await update_video_status(video_id, backend_url, "processing", 50, "Creating Subtitles")
        subtitle_segments = create_subtitle_segments(transcription_result, target_language)
        srt_path = str(Path(audio_wav).with_name(f"{Path(audio_wav).stem}_subtitles.srt"))
        create_srt_file(subtitle_segments, srt_path)
        temp_files.append(srt_path)

        await update_video_status(video_id, backend_url, "processing", 60, "Translating")
        translated_text = translate_text(original_text, target_language)

        await update_video_status(video_id, backend_url, "processing", 75, "Generating Audio")
        dubbed_audio_path = str(Path(audio_wav).with_name(f"{Path(audio_wav).stem}_dubbed.mp3"))
        generate_dubbed_audio_enhanced(translated_text, target_language, dubbed_audio_path, video_duration, use_male_voice)
        temp_files.append(dubbed_audio_path)

        await update_video_status(video_id, backend_url, "processing", 90, "Final Rendering")
        final_output = str(output_dir / f"dubbed_{video_id}_{target_language}.mp4")

        # Create ASS file and return path
        ass_folder = output_dir / "subtitles"
        ass_folder.mkdir(parents=True, exist_ok=True)
        ass_path = str(ass_folder / "generated_subtitles.ass")
        create_ass_file(subtitle_segments, ass_path, video_width=vw, video_height=vh, lang_code=target_language)

        combine_video_with_audio_and_ass_subtitles(video_path, dubbed_audio_path, ass_path, final_output)

        await update_video_status(video_id, backend_url, "completed", 100, "Completed", dubbed_video_path=final_output)
        logger.info("COMPLETED! Output: %s", final_output)

    except Exception as e:
        logger.error("ERROR: %s", e, exc_info=True)
        await update_video_status(video_id, backend_url, "failed", 0, "Failed", error_message=str(e))

    finally:
        # cleanup temp files
        for f in temp_files:
            try:
                if os.path.exists(f):
                    os.remove(f)
            except Exception:
                pass

# ---------- CLI ----------
def main():
    parser = argparse.ArgumentParser(description="Video Dubbing with ASS Subtitles")
    parser.add_argument("--video-path", required=True)
    parser.add_argument("--target-language", required=True, help="Language code, e.g. 'hi', 'ta', 'te', etc.")
    parser.add_argument("--video-id", required=True)
    parser.add_argument("--backend-url", required=True)
    parser.add_argument("--male-voice", action="store_true", default=True)
    args = parser.parse_args()

    load_whisper_model()
    asyncio.run(process_video_task(
        video_path=args.video_path,
        target_language=args.target_language,
        video_id=args.video_id,
        backend_url=args.backend_url,
        use_male_voice=args.male_voice
    ))

if __name__ == "__main__":
    main()
