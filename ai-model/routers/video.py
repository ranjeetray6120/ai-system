from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from fastapi.responses import Response
import logging
import shutil
import os
import uuid
from services.local_video_service import generate_local_video

router = APIRouter(prefix="/video", tags=["Image+Audio to Video"])
logger = logging.getLogger(__name__)

@router.post("/", summary="Generate Video from Image and Audio (Local)")
async def generate_video_endpoint(
    image_file: UploadFile = File(...),
    audio_file: UploadFile = File(...)
):
    """
    Combines an uploaded image and audio file into a video using MoviePy.
    """
    try:
        # Read file contents into memory
        image_bytes = await image_file.read()
        audio_bytes = await audio_file.read()
        
        video_bytes = generate_local_video(image_bytes, audio_bytes)
        
        return Response(content=video_bytes, media_type="video/mp4")
    except Exception as e:
        logger.error(f"Video generation failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
