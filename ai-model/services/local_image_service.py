from diffusers import DiffusionPipeline
import torch
from config import settings
import logging
import io
from PIL import Image

logger = logging.getLogger(__name__)

# Cache
image_pipe = None

def load_image_model():
    """
    Loads text-to-image model.
    Using 'segmind/tiny-sd' for speed on CPU/Standard GPU.
    """
    global image_pipe
    if image_pipe is None:
        logger.info("Loading Tiny-SD model...")
        try:
            # check if cuda is available
            device = "cuda" if torch.cuda.is_available() else "cpu"
            dtype = torch.float16 if device == "cuda" else torch.float32
            
            # Tiny-SD is very small and fast
            image_pipe = DiffusionPipeline.from_pretrained(
                "segmind/tiny-sd", 
                torch_dtype=dtype
            )
            image_pipe.to(device)
            
            # Enable memory optimizations
            if device == "cuda":
                image_pipe.enable_attention_slicing()
                
            logger.info(f"Tiny-SD model loaded on {device}.")
        except Exception as e:
            logger.error(f"Failed to load Image model: {e}")
            raise

def generate_local_image(prompt: str, width: int = 256, height: int = 256, upscale: bool = False):
    """
    Generates image locally and optionally upscales it to 4K or custom dimensions.
    Returns bytes (JPEG).
    """
    global image_pipe
    if image_pipe is None:
        load_image_model()
        
    # Generate at base resolution (Tiny-SD is best at 256x256 or 512x512)
    # We generate at 256x256 and then upscale if needed to maintain speed
    image = image_pipe(prompt, num_inference_steps=20).images[0]
    
    # Upscale logic
    if upscale:
        # 4K Resolution: 3840 x 2160 (16:9)
        # Note: Tiny-SD generates square images by default. 
        # For 4K, we'll upscale to 4K dimensions.
        target_width = width if width > 256 else 3840
        target_height = height if height > 256 else 2160
        logger.info(f"Upscaling image to {target_width}x{target_height}...")
        image = image.resize((target_width, target_height), resample=Image.LANCZOS)
    elif width > 256 or height > 256:
        logger.info(f"Resizing image to {width}x{height}...")
        image = image.resize((width, height), resample=Image.LANCZOS)

    # Save to buffer
    buffer = io.BytesIO()
    image.save(buffer, format="JPEG", quality=95)
    buffer.seek(0)
    return buffer.read()
