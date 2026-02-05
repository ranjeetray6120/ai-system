from fastapi import APIRouter, HTTPException
from fastapi.responses import Response
from pydantic import BaseModel
import logging
from services.local_image_service import generate_local_image

router = APIRouter(prefix="/image", tags=["Text-to-Image"])
logger = logging.getLogger(__name__)

class ImageRequest(BaseModel):
    prompt: str
    width: int = 256
    height: int = 256
    upscale: bool = False

@router.post("/", summary="Generate Image from Text (Local)")
async def generate_image_endpoint(request: ImageRequest):
    """
    Generates an image using the local Tiny-SD model with optional upscaling.
    """
    try:
        image_bytes = generate_local_image(
            request.prompt, 
            width=request.width, 
            height=request.height, 
            upscale=request.upscale
        )
        return Response(content=image_bytes, media_type="image/jpeg")
    except Exception as e:
        logger.error(f"Image generation failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
