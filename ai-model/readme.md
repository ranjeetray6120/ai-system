# AI Media Generation System - Agent Instructions

## Project Overview

We need to build an AI-based system with three main modules:

1. Text to Speech (TTS)
2. Text to Image
3. Image + Speech to Video

The system must expose APIs and use Hugging Face services.

The goal is:
- Generate audio from text
- Generate images from text
- Generate video from image + audio
- Secure APIs using API keys
- Allow team members to use these APIs

---

## Technology Stack

- Language: Python
- Framework: FastAPI
- AI Provider: Hugging Face API
- Authentication: API Key
- Hosting: Cloud (Render / AWS / Railway)

---

## System Architecture

Client → API Server → Hugging Face API → Output

Client sends request with API key  
Server validates key  
Server calls Hugging Face  
Server returns result

---

## Module 1: Text to Speech API

### Endpoint
POST /api/tts

### Input
{
  "text": "Hello world"
}

### Output
Audio file (wav/mp3)

### Implementation
- Use Hugging Face TTS model
- Send text to HF inference API
- Save audio response
- Return audio path or file

---

## Module 2: Text to Image API

### Endpoint
POST /api/image

### Input
{
  "prompt": "A boy studying at night with laptop"
}

### Output
Image file (png/jpg)

### Implementation
- Use Stable Diffusion via Hugging Face
- Send prompt to HF API
- Save generated image
- Return image path or file

---

## Module 3: Image + Speech to Video API

### Endpoint
POST /api/video

### Input
Form Data:
- image file
- audio file

### Output
Video file (mp4)

### Implementation
- Use Wav2Lip or SadTalker
- Sync audio with face image
- Generate video
- Return video file

---

## API Key System

### Purpose
Protect APIs and control access.

### Steps
1. Generate unique API keys using UUID
2. Store keys in database or file
3. Validate key in every request
4. Reject invalid requests

### Example Header
x-api-key: USER_API_KEY

---

## Environment Configuration

Use .env file:

HF_API_KEY=hf_xxxxxxxxx
SECRET_KEY=your_secret

Do not expose keys in frontend.

---

## Security Rules

- Never share Hugging Face key publicly
- Always validate API keys
- Apply rate limits
- Log all requests

---

## Development Phases

### Phase 1: Setup
- Create HF account
- Generate API token
- Test basic API calls

### Phase 2: Core APIs
- Build TTS endpoint
- Build Image endpoint
- Build Video endpoint

### Phase 3: Authentication
- Add API key system
- Connect with DB

### Phase 4: Deployment
- Deploy on cloud
- Configure domain
- Enable HTTPS

### Phase 5: Testing
- Team testing
- Load testing
- Bug fixing

---

## Expected Output

The final system should:

- Accept text and return audio
- Accept prompt and return image
- Accept image+audio and return video
- Authenticate users
- Run on public server

---

## Resume Description

"Developed and deployed an AI-based media generation platform using FastAPI and Hugging Face with secure API authentication."

---

## Agent Instructions

You must:

- Follow best coding practices
- Write clean and modular code
- Handle errors properly
- Add logging
- Provide documentation
- Optimize performance
- Make system scalable

Focus on production-ready implementation.

End of Instructions.
