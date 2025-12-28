import google.generativeai as genai
from config import GEMINI_API_KEY

genai.configure(api_key=GEMINI_API_KEY)

model = genai.GenerativeModel("models/gemini-flash-lite-latest")

def generate_ai_text(prompt: str) -> str:
    response = model.generate_content(prompt)
    return response.text.strip()
