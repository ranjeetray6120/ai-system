from huggingface_hub import InferenceClient
from config import settings
import logging
import traceback

logger = logging.getLogger(__name__)

if not settings.HF_API_KEY:
    logger.warning("HF_API_KEY is not set.")

client = InferenceClient(token=settings.HF_API_KEY)

def generate_text(model_id: str, prompt: str, **kwargs):
    """
    Generates text using the specific HF model.
    """
    try:
        response = client.text_generation(prompt, model=model_id, **kwargs)
        return response
    except Exception as e:
        logger.error(f"HF Error details: {str(e)}")
        logger.error(traceback.format_exc())
        raise

def text_to_speech(model_id: str, text: str):
    """
    Generates audio from text using the specific HF model.
    Returns raw bytes of the audio file.
    """
    try:
        # text_to_speech returns bytes directly
        response = client.text_to_speech(text, model=model_id)
        return response
    except Exception as e:
        logger.error(f"HF TTS Error details: {str(e)}")
        logger.error(traceback.format_exc())
        raise
