import re
from gtts import gTTS
import os

def strip_markdown_and_latex(text: str) -> str:
    # Remove Markdown bold/italic
    text = re.sub(r"\*\*(.*?)\*\*", r"\1", text)
    text = re.sub(r"\*(.*?)\*", r"\1", text)
    # Remove inline LaTeX $...$
    text = re.sub(r"\$+.*?\$+", "", text)
    # Remove LaTeX \text{} and other commands
    text = re.sub(r"\\[a-zA-Z]+{(.*?)}", r"\1", text)
    # Remove remaining backslashes
    text = text.replace("\\", "")
    return text

def generate_audio(text: str, output_path: str):
    clean_text = strip_markdown_and_latex(text)
    tts = gTTS(text=clean_text, lang="en")
    tts.save(output_path)


