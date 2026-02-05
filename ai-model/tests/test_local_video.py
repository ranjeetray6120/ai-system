import logging
import time
import sys
import os

# Add parent directory to path so we can import services
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from services.local_video_service import generate_local_video

# Configure logging
logging.basicConfig(level=logging.INFO)

def main():
    print("Testing Local Video Generation (MoviePy)...")
    
    # Needs inputs from previous steps (check in current dir where script runs)
    if not os.path.exists("local_test_image.jpg") or not os.path.exists("local_test_audio.wav"):
        print("Failed: local_test_image.jpg or local_test_audio.wav not found. Run previous tests first.")
        return

    try:
        with open("local_test_image.jpg", "rb") as f:
            image_bytes = f.read()
        with open("local_test_audio.wav", "rb") as f:
            audio_bytes = f.read()
            
        start_time = time.time()
        print("Combining image and audio...")
        video_bytes = generate_local_video(image_bytes, audio_bytes)
        end_time = time.time()
        
        output_file = "local_test_video.mp4"
        with open(output_file, "wb") as f:
            f.write(video_bytes)
            
        print(f"Success! Video saved to {output_file}")
        print(f"Time taken: {end_time - start_time:.2f} seconds")
    except Exception as e:
        print(f"Test Failed: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
