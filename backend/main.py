from fastapi import FastAPI
from fastapi.responses import FileResponse
from pydantic import BaseModel
from ai_service import generate_ai_text
from tts_service import generate_audio
from config import AUDIO_FILE_PATH
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = [
    "http://192.168.0.102:3000", 
    "http://localhost:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins= origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Prompt(BaseModel):
    text: str

@app.post("/ask")
def ask(prompt: Prompt):
    ai_text = generate_ai_text(prompt.text)
    generate_audio(ai_text, AUDIO_FILE_PATH)

    return {
        "text": ai_text,
        "audio_url": "/audio"
    }

@app.get("/audio")
def audio():
    return FileResponse(AUDIO_FILE_PATH, media_type="audio/mpeg")
