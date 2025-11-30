import os
from google.cloud import texttospeech
from dotenv import load_dotenv
load_dotenv() 

def debug_google_cloud_tts():
    print("=== Google Cloud TTS Debug ===")
    
    # Check environment variable
    creds_path = os.getenv('GOOGLE_APPLICATION_CREDENTIALS')
    print(f"1. Credentials path: {creds_path}")
    
    if creds_path:
        print(f"2. File exists: {os.path.exists(creds_path)}")
        if os.path.exists(creds_path):
            print(f"3. File size: {os.path.getsize(creds_path)} bytes")
    else:
        print("2. ERROR: GOOGLE_APPLICATION_CREDENTIALS not found in environment")
        return False
    
    try:
        print("4. Initializing TTS client...")
        client = texttospeech.TextToSpeechClient()
        print("   ✓ Client initialized successfully")
        
        print("5. Listing available Hindi voices...")
        voices_request = texttospeech.ListVoicesRequest(language_code="kn-IN")
        voices_response = client.list_voices(request=voices_request)
        
        hindi_voices = []
        for voice in voices_response.voices:
            hindi_voices.append(f"   - {voice.name} ({voice.ssml_gender.name})")
        
        if hindi_voices:
            print("   Available Hindi voices:")
            for voice in hindi_voices[:5]:  # Show first 5
                print(voice)
        else:
            print("   ⚠️  No Hindi voices found")
        
        print("6. Testing simple Hindi TTS...")
        
        # Use the most basic Hindi voice
        synthesis_input = texttospeech.SynthesisInput(text="नमस्ते")
        
        voice = texttospeech.VoiceSelectionParams(
            language_code="hi-IN",
            name="hi-IN-Standard-A"  # Most basic voice
        )
        
        audio_config = texttospeech.AudioConfig(
            audio_encoding=texttospeech.AudioEncoding.MP3
        )
        
        response = client.synthesize_speech(
            input=synthesis_input,
            voice=voice,
            audio_config=audio_config
        )
        
        test_file = "test_debug.mp3"
        with open(test_file, "wb") as out:
            out.write(response.audio_content)
        
        file_size = os.path.getsize(test_file)
        print(f"7. Test audio generated: {file_size} bytes")
        
        if file_size > 1000:
            print("   ✓ SUCCESS: Google Cloud TTS is working!")
            os.remove(test_file)
            return True
        else:
            print("   ✗ FAIL: Generated audio file is too small")
            return False
            
    except Exception as e:
        print(f"   ✗ ERROR: {str(e)}")
        print(f"   Error type: {type(e).__name__}")
        return False

if __name__ == "__main__":
    debug_google_cloud_tts()