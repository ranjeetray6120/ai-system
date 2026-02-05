import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    HF_API_KEY = os.getenv("HF_API_KEY")
    SECRET_KEY = os.getenv("SECRET_KEY", "default_secret")
    API_V1_STR = "/api"
    PROJECT_NAME = "AI Media Generation API"

settings = Settings()
