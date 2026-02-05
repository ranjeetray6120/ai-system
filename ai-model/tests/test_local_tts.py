import logging
import time
import sys
import os

# Add parent directory to path so we can import services
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from services.local_tts_service import generate_local_audio

# Configure logging
logging.basicConfig(level=logging.INFO)

def main():
    print("Testing Local TTS (SpeechT5)...")
    print("Top download the model if not cached, this may take a minute...")
    
    try:
        start_time = time.time()
        text = "Hello! I am running locally on your computer now."
        audio_bytes = generate_local_audio(text)
        end_time = time.time()
        
        output_file = "local_test_audio.wav"
        with open(output_file, "wb") as f:
            f.write(audio_bytes)
            
        print(f"Success! Audio saved to {output_file}")
        print(f"Time taken: {end_time - start_time:.2f} seconds")
    except Exception as e:
        print(f"Test Failed: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
