import logging
import time
import os
import sys

# Add parent directory to path so we can import services
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from services.local_tts_service import generate_local_audio
from services.local_image_service import generate_local_image
from services.local_video_service import generate_local_video

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def main():
    print("=== Generating Kids Story: The Brave Little Robot ===")
    
    story_text = "Once upon a time, there was a brave little robot named Beep. Beep loved to explore the stars and make new friends."
    image_prompt = "A cute small robot exploring space with stars and colorful planets, cartoon style, vibrant colors"
    
    try:
        # Step 1: Audio
        print(f"\n[1/3] Generating Audio for: '{story_text}'...")
        start_t = time.time()
        audio_bytes = generate_local_audio(story_text)
        print(f"Audio generated in {time.time() - start_t:.2f}s")
        
        # Step 2: Image
        print(f"\n[2/3] Generating Image for: '{image_prompt}'...")
        start_t = time.time()
        image_bytes = generate_local_image(image_prompt)
        print(f"Image generated in {time.time() - start_t:.2f}s")
        
        # Step 3: Video
        print(f"\n[3/3] Combining into Video...")
        start_t = time.time()
        video_bytes = generate_local_video(image_bytes, audio_bytes)
        print(f"Video composed in {time.time() - start_t:.2f}s")
        
        # Save Outputs
        output_dir = "story_output"
        os.makedirs(output_dir, exist_ok=True)
        
        with open(f"{output_dir}/story_audio.wav", "wb") as f:
            f.write(audio_bytes)
        with open(f"{output_dir}/story_image.jpg", "wb") as f:
            f.write(image_bytes)
        with open(f"{output_dir}/story_video.mp4", "wb") as f:
            f.write(video_bytes)
            
        print(f"\nSUCCESS! All files saved in '{output_dir}/'")
        print(f"Video Path: {os.path.abspath(f'{output_dir}/story_video.mp4')}")
        
    except Exception as e:
        print(f"Error occurred: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
