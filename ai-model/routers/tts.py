from fastapi import APIRouter, HTTPException, BackgroundTasks
from fastapi.responses import Response
from pydantic import BaseModel
import logging
from services.local_tts_service import generate_local_audio

router = APIRouter(prefix="/tts", tags=["Text-to-Speech"])
logger = logging.getLogger(__name__)

class TTSRequest(BaseModel):
    text: str
    model: str = "microsoft/speecht5_tts"  # Default, kept for API compatibility

@router.post("/", summary="Generate Audio from Text (Local)")
async def generate_speech(request: TTSRequest):
    """
    Generates audio using the local SpeechT5 model.
    """
    try:
        audio_bytes = generate_local_audio(request.text)
        return Response(content=audio_bytes, media_type="audio/wav")
    except Exception as e:
        logger.error(f"TTS generation failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
