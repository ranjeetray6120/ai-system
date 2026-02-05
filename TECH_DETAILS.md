# AI Media Generation System: Technical Specifications

Is document mein project ki architecture, technology stack, aur use kiye gaye AI models ki poori jaankari di gayi hai.

## 🏗️ System Architecture
Project ek **Microservices Architecture** follow karta hai:
1.  **Frontend**: User Interface (React + Vite)
2.  **Backend**: Business Logic & Security (Java Spring Boot)
3.  **AI Service**: Media Generation (Python FastAPI + PyTorch)
4.  **Database**: Data persistence (MySQL)

---

## 🤖 AI Models Used

Humné speed aur efficiency ke liye optimize kiye gaye models use kiye hain:

### 1. Text-to-Image
- **Model**: `segmind/tiny-sd` (Tiny Stable Diffusion)
- **Kyun**: Ye original Stable Diffusion ka chota version hai jo CPU aur low-end GPUs par bhi bohot fast image generate karta hai.
- **Library**: `diffusers` by Hugging Face.

### 2. Text-to-Speech (Audio)
- **Model**: `microsoft/speecht5_tts`
- **Vocoder**: `microsoft/speecht5_hifigan`
- **Kyun**: Ye clean aur natural-sounding human voice generate karta hai.
- **Library**: `transformers` & `soundfile`.

### 3. Image+Audio to Video
- **Library**: `moviepy`
- **Process**: Ye static image aur generated audio ko blend karke ek `.mp4` video banata hai.

---

## 🛠️ Technology Stack

### Frontend (React)
- **Framework**: React.js with Vite
- **Styling**: Vanilla CSS (Modern aesthetic with glassmorphism)
- **Icons**: Lucide-react
- **API Client**: Axios

### Backend (Spring Boot)
- **Framework**: Java Spring Boot 3
- **Security**: JWT (Authentication) & API Keys (External Integration)
- **Database ORM**: Spring Data JPA (Hibernate)
- **Testing**: Maven

### AI Service (Python)
- **Framework**: FastAPI (High performance Python API)
- **Deep Learning**: PyTorch
- **Image Processing**: Pillow (PIL)
- **Task Scheduling**: Uvicorn

---

## 🔒 Security Features
- **JWT Authentication**: User login ke liye secure token system.
- **Multi-API Keys**: Users apne projects ke liye multiple named API keys generate kar sakte hain.
- **Stat Tracking**: Har user ka usage (images/audio generated) database mein track hota hai.
