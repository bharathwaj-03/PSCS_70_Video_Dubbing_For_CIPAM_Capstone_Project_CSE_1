# # python_service/main.py
# import os
# import asyncio
# import tempfile
# import shutil
# from pathlib import Path
# from typing import Optional

# import whisper
# import requests
# from fastapi import FastAPI, File, UploadFile, Form, HTTPException, BackgroundTasks
# from fastapi.middleware.cors import CORSMiddleware
# from moviepy.editor import VideoFileClip, AudioFileClip, CompositeVideoClip, TextClip
# from gtts import gTTS
# from googletrans import Translator
# import uvicorn
# from pydantic import BaseModel
# import logging

# # Configure logging
# logging.basicConfig(level=logging.INFO)
# logger = logging.getLogger(__name__)

# app = FastAPI(title="Video Dubbing Microservice", version="1.0.0")

# # CORS middleware
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Configuration
# BACKEND_URL = os.getenv("BACKEND_URL", "http://localhost:5000")
# OUTPUT_DIR = Path("outputs")
# OUTPUT_DIR.mkdir(exist_ok=True)

# # Initialize models
# whisper_model = None
# translator = Translator()

# def load_whisper_model():
#     """Load Whisper model on startup"""
#     global whisper_model
#     try:
#         logger.info("Loading Whisper model...")
#         whisper_model = whisper.load_model("base")
#         logger.info("Whisper model loaded successfully")
#     except Exception as e:
#         logger.error(f"Failed to load Whisper model: {e}")
#         raise

# class ProcessingStatus(BaseModel):
#     video_id: str
#     status: str
#     progress: float
#     processing_stage: str
#     dubbed_video_path: Optional[str] = None
#     error_message: Optional[str] = None

# async def update_video_status(video_id: str, status: str, progress: float = 0, 
#                             processing_stage: str = "", dubbed_video_path: str = None, 
#                             error_message: str = None):
#     """Update video processing status in the main backend"""
#     try:
#         payload = {
#             "status": status,
#             "progress": progress,
#             "processingStage": processing_stage
#         }
        
#         if dubbed_video_path:
#             payload["dubbedVideoPath"] = dubbed_video_path
        
#         if error_message:
#             payload["errorMessage"] = error_message
            
#         response = requests.post(
#             f"{BACKEND_URL}/api/videos/{video_id}/update-status",
#             json=payload,
#             timeout=30
#         )
        
#         if response.status_code != 200:
#             logger.error(f"Failed to update status: {response.text}")
            
#     except Exception as e:
#         logger.error(f"Error updating video status: {e}")



# async def process_video_task(video_path: str, target_language: str, target_language_name: str, video_id: str):
#     """Main video processing task"""
#     temp_files = []
    
#     try:
#         await update_video_status(video_id, "processing", 0, "audio_extraction")
        
#         # Step 1: Extract audio from video
#         logger.info(f"Step 1: Extracting audio from {video_path}")
#         audio_path = extract_audio_from_video(video_path)
#         temp_files.append(audio_path)
#         await update_video_status(video_id, "processing", 25, "audio_extraction")
        
#         # Step 2: Transcribe audio with Whisper
#         logger.info("Step 2: Transcribing audio")
#         transcription_result = transcribe_audio_with_timestamps(audio_path)
#         original_text = transcription_result['text']
#         await update_video_status(video_id, "processing", 50, "voice_analysis")
        
#         # Step 3: Translate text
#         logger.info("Step 3: Translating text")
#         translated_text = translate_text(original_text, target_language)
#         await update_video_status(video_id, "processing", 70, "language_synthesis")
        
#         # Step 4: Generate dubbed audio
#         logger.info("Step 4: Generating dubbed audio")
#         dubbed_audio_path = video_path.replace('.mp4', f'_dubbed_{target_language}.wav')
#         generate_dubbed_audio(translated_text, target_language, dubbed_audio_path)
#         temp_files.append(dubbed_audio_path)
#         await update_video_status(video_id, "processing", 85, "final_rendering")
        
#         # Step 5: Create subtitles
#         logger.info("Step 5: Creating subtitles")
#         video_clip = VideoFileClip(video_path)
#         original_duration = video_clip.duration
#         video_clip.close()
        
#         subtitle_segments = create_subtitles(translated_text, original_duration)
        
#         # Step 6: Combine everything
#         logger.info("Step 6: Final rendering")
#         output_filename = f"dubbed_{video_id}_{target_language}.mp4"
#         output_path = OUTPUT_DIR / output_filename
        
#         combine_video_with_dubbed_audio_and_subtitles(
#             video_path, dubbed_audio_path, subtitle_segments, str(output_path)
#         )
        
#         await update_video_status(
#             video_id, 
#             "completed", 
#             100, 
#             "completed", 
#             str(output_path)
#         )
        
#         logger.info(f"Video processing completed successfully: {output_path}")
        
#     except Exception as e:
#         logger.error(f"Error processing video: {e}")
#         await update_video_status(
#             video_id, 
#             "failed", 
#             0, 
#             "failed", 
#             error_message=str(e)
#         )
    
#     finally:
#         # Clean up temporary files
#         for temp_file in temp_files:
#             try:
#                 if os.path.exists(temp_file):
#                     os.remove(temp_file)
#             except Exception as e:
#                 logger.error(f"Error cleaning up temp file {temp_file}: {e}")

# @app.on_event("startup")
# async def startup_event():
#     """Initialize models on startup"""
#     load_whisper_model()

# @app.post("/process-video")
# async def process_video(
#     background_tasks: BackgroundTasks,
#     video: UploadFile = File(...),
#     target_language: str = Form(...),
#     target_language_name: str = Form(...),
#     video_id: str = Form(...)
# ):
#     """Endpoint to receive video and start processing"""
    
#     if not video.content_type.startswith('video/'):
#         raise HTTPException(status_code=400, detail="Only video files are allowed")
    
#     # Save uploaded video temporarily
#     temp_video_path = None
    
#     try:
#         # Create temporary file
#         suffix = Path(video.filename).suffix
#         with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as temp_file:
#             temp_video_path = temp_file.name
#             shutil.copyfileobj(video.file, temp_file)
        
#         # Add background task for video processing
#         background_tasks.add_task(
#             process_video_task, 
#             temp_video_path, 
#             target_language, 
#             target_language_name, 
#             video_id
#         )
        
#         return {
#             "success": True,
#             "message": "Video processing started successfully",
#             "video_id": video_id
#         }
        
#     except Exception as e:
#         # Clean up temp file if error occurred
#         if temp_video_path and temp_video_path.exists():
#             temp_video_path.unlink()
        
#         logger.error(f"Error starting video processing: {e}")
#         raise HTTPException(status_code=500, detail=f"Failed to start processing: {str(e)}")

# @app.get("/health")
# async def health_check():
#     """Health check endpoint"""
#     return {
#         "status": "healthy",
#         "whisper_loaded": whisper_model is not None,
#         "output_dir": str(OUTPUT_DIR),
#         "backend_url": BACKEND_URL
#     }

# if __name__ == "__main__":
#     uvicorn.run(app, host="0.0.0.0", port=8000)