from fastapi import FastAPI
from config import settings
from routers import tts, image, video

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

app.include_router(tts.router, prefix=settings.API_V1_STR)
app.include_router(image.router, prefix=settings.API_V1_STR)
app.include_router(video.router, prefix=settings.API_V1_STR)

@app.get("/")
def read_root():
    return {"message": "Welcome to AI Media Generation System API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
