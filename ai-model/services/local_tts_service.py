from transformers import pipeline, SpeechT5Processor, SpeechT5ForTextToSpeech, SpeechT5HifiGan
from datasets import load_dataset
import torch
import soundfile as sf
import os
import logging

logger = logging.getLogger(__name__)

# Global variables to cache model
processor = None
model = None
vocoder = None
embeddings_dataset = None

def load_tts_model():
    """
    Loads model into memory. This might take time on first run (downloads model).
    """
    global processor, model, vocoder, embeddings_dataset
    if model is None:
        logger.info("Loading SpeechT5 model locally...")
        try:
            processor = SpeechT5Processor.from_pretrained("microsoft/speecht5_tts")
            model = SpeechT5ForTextToSpeech.from_pretrained("microsoft/speecht5_tts")
            vocoder = SpeechT5HifiGan.from_pretrained("microsoft/speecht5_hifigan")
            
            # Load xvector embeddings for speaker (using a default one)
            embeddings_dataset = load_dataset("Matthijs/cmu-arctic-xvectors", split="validation")
            
            logger.info("SpeechT5 model loaded successfully.")
        except Exception as e:
            logger.error(f"Failed to load TTS model: {e}")
            raise

import numpy as np
import io

def generate_local_audio(text: str):
    """
    Generates audio using local SpeechT5 model.
    Handles long text by chunking.
    """
    global processor, model, vocoder, embeddings_dataset
    
    if model is None:
        load_tts_model()
    
    # Split text into sentences or chunks of ~200 chars
    # Basic sentence splitter (can be improved with nltk if needed)
    chunks = []
    current_chunk = ""
    for sentence in text.replace("\n", ". ").split(". "):
        if len(current_chunk) + len(sentence) < 200:
            current_chunk += sentence + ". "
        else:
            chunks.append(current_chunk.strip())
            current_chunk = sentence + ". "
    if current_chunk:
        chunks.append(current_chunk.strip())

    all_speech = []
    # Select a speaker (index 7306 is a standard default in examples)
    speaker_embeddings = torch.tensor(embeddings_dataset[7306]["xvector"]).unsqueeze(0)

    for chunk in chunks:
        if not chunk.strip(): continue
        inputs = processor(text=chunk, return_tensors="pt")
        
        # Generate speech for this chunk
        with torch.no_grad():
            speech = model.generate_speech(inputs["input_ids"], speaker_embeddings, vocoder=vocoder)
            all_speech.append(speech.numpy())

    # Concatenate all chunks
    if not all_speech:
        return None
        
    combined_speech = np.concatenate(all_speech)
    
    # Convert to bytes
    buffer = io.BytesIO()
    sf.write(buffer, combined_speech, samplerate=16000, format='wav')
    buffer.seek(0)
    return buffer.read()
