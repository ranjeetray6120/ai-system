import logging
import time
import sys
import os

# Add parent directory to path so we can import services
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from services.local_image_service import generate_local_image

# Configure logging
logging.basicConfig(level=logging.INFO)

def main():
    print("Testing Local Image Generation (Tiny-SD)...")
    
    try:
        start_time = time.time()
        prompt = "A futuristic city with flying cars, cinematic lighting"
        print(f"Generating image for prompt: '{prompt}'")
        
        image_bytes = generate_local_image(prompt)
        end_time = time.time()
        
        output_file = "local_test_image.jpg"
        with open(output_file, "wb") as f:
            f.write(image_bytes)
            
        print(f"Success! Image saved to {output_file}")
        print(f"Time taken: {end_time - start_time:.2f} seconds")
    except Exception as e:
        print(f"Test Failed: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
