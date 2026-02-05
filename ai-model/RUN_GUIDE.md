# AI Model Service: Run Guide

Follow these steps to run the AI Model service on your Linux server.

## 1. Create Virtual Environment
It is recommended to use a virtual environment to keep dependencies isolated:
```bash
# Install venv if not present
apt update && apt install python3-venv python3-pip libsndfile1 libgl1 -y

# Create and activate venv
python3 -m venv venv
source venv/bin/activate
```

## 2. Install Dependencies
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

## 3. Run the Service

### Development Mode
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

### Production Mode (Background)
To keep the service running after you close the terminal:
```bash
nohup uvicorn main:app --host 0.0.0.0 --port 8000 > ai_model.log 2>&1 &
```

## 4. Model Downloading
The first time you run the service or generate media, the system will **automatically download** several GBs of model weights from Hugging Face:
- `segmind/tiny-sd` (~700MB)
- `microsoft/speecht5_tts` (~600MB)
- `microsoft/speecht5_hifigan` (~50MB)

### Pre-download Models (Optional)
If you want to download everything before starting the API, run:
```bash
python3 -c "from services.local_image_service import load_image_model; from services.local_tts_service import load_tts_model; load_image_model(); load_tts_model()"
```

## 🔍 Verification
- **API Docs**: open `http://YOUR_SERVER_IP:8000/docs` in your browser.
- **Logs**: check logs using `tail -f ai_model.log`.
