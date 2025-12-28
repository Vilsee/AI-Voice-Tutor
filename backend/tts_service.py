from gtts import gTTS

def generate_audio(text: str, output_path: str):
    tts = gTTS(text=text, lang="en")
    tts.save(output_path)
