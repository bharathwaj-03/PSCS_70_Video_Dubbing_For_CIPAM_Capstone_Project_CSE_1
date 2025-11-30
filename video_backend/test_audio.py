#!/usr/bin/env python3
"""
Quick debug script to test each component individually
"""

import whisper
import os
from gtts import gTTS
from googletrans import Translator
from pydub import AudioSegment
import tempfile

def test_whisper_transcription(audio_path):
    """Test Whisper transcription"""
    print(f"Testing Whisper transcription on: {audio_path}")
    
    if not os.path.exists(audio_path):
        print(f"ERROR: Audio file not found: {audio_path}")
        return None
    
    file_size = os.path.getsize(audio_path)
    print(f"Audio file size: {file_size} bytes")
    
    try:
        model = whisper.load_model("base")
        result = model.transcribe(audio_path, verbose=True)
        text = result['text'].strip()
        
        print(f"Transcription successful!")
        print(f"Text length: {len(text)} characters")
        print(f"Text: '{text}'")
        
        return text
    except Exception as e:
        print(f"ERROR: Transcription failed: {e}")
        return None

def test_translation(text, target_lang):
    """Test Google Translate"""
    print(f"\nTesting translation to '{target_lang}'")
    print(f"Input text: '{text[:100]}...'")
    
    if not text or not text.strip():
        print("ERROR: Empty text provided")
        return None
    
    try:
        translator = Translator()
        result = translator.translate(text, dest=target_lang)
        translated = result.text.strip()
        
        print(f"Translation successful!")
        print(f"Translated text length: {len(translated)} characters")
        print(f"Translated text: '{translated}'")
        
        return translated
    except Exception as e:
        print(f"ERROR: Translation failed: {e}")
        return None

def test_tts(text, language, output_path):
    """Test gTTS"""
    print(f"\nTesting TTS for language '{language}'")
    print(f"Text: '{text[:100]}...'")
    
    if not text or not text.strip():
        print("ERROR: Empty text provided")
        return False
    
    try:
        tts = gTTS(text=text, lang=language, slow=False)
        tts.save(output_path)
        
        if os.path.exists(output_path):
            file_size = os.path.getsize(output_path)
            print(f"TTS successful! File size: {file_size} bytes")
            
            # Test audio properties
            audio = AudioSegment.from_mp3(output_path)
            duration = len(audio) / 1000.0
            rms = audio.rms
            
            print(f"Audio duration: {duration}s")
            print(f"Audio RMS (loudness): {rms}")
            
            if rms == 0:
                print("WARNING: Audio is silent (RMS = 0)!")
            
            return True
        else:
            print("ERROR: TTS file not created")
            return False
            
    except Exception as e:
        print(f"ERROR: TTS failed: {e}")
        return False

def main():
    # Test with sample text
    sample_text = "Hello, this is a test of the text-to-speech system."
    
    print("=== TTS COMPONENT TEST ===")
    
    # Test different languages
    languages_to_test = ['en', 'hi', 'ta', 'kn']
    
    for lang in languages_to_test:
        print(f"\n--- Testing language: {lang} ---")
        output_file = f"test_tts_{lang}.mp3"
        
        success = test_tts(sample_text, lang, output_file)
        
        if success:
            print(f"✓ {lang}: SUCCESS")
        else:
            print(f"✗ {lang}: FAILED")
        
        # Cleanup
        if os.path.exists(output_file):
            os.remove(output_file)
    
    print("\n=== FULL PIPELINE TEST ===")
    
    # Ask user for audio file
    audio_path = input("E:\\mukesh.mp4").strip()
    
    if audio_path and os.path.exists(audio_path):
        # Test full pipeline
        print("\n1. Testing transcription...")
        text = test_whisper_transcription(audio_path)
        
        if text:
            target_lang = input("Enter target language code (e.g., 'hi' for Hindi): ").strip() or 'hi'
            
            print("2. Testing translation...")
            translated = test_translation(text, target_lang)
            
            if translated:
                print("3. Testing TTS...")
                output_tts = "test_final_tts.mp3"
                success = test_tts(translated, target_lang, output_tts)
                
                if success:
                    print(f"\n✓ FULL PIPELINE SUCCESS! Check {output_tts}")
                else:
                    print("\n✗ TTS step failed")
            else:
                print("\n✗ Translation step failed")
        else:
            print("\n✗ Transcription step failed")
    else:
        print("No audio file provided for full test")

if __name__ == "__main__":
    main()