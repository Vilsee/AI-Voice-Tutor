import speech_recognition as sr

def recognize_speech(timeout=5, phrase_time_limit=8):
    recognizer = sr.Recognizer()

    # Improve noise handling
    recognizer.energy_threshold = 300
    recognizer.dynamic_energy_threshold = True

    with sr.Microphone() as source:
        print("\nListening... Speak now")

        recognizer.adjust_for_ambient_noise(source, duration=0.5)

        try:
            audio = recognizer.listen(
                source,
                timeout=timeout,
                phrase_time_limit=phrase_time_limit
            )
        except sr.WaitTimeoutError:
            print("⏳ No speech detected (silence)")
            return None

    try:
        text = recognizer.recognize_google(audio)
        print(f"Recognized Text: {text}")
        return text

    except sr.UnknownValueError:
        print("Speech unclear / could not understand")
        return None

    except sr.RequestError as e:
        print(f"Speech service error: {e}")
        return None


if __name__ == "__main__":
    while True:
        result = recognize_speech()
        if result:
            print("Final Output:", result)
        print("-" * 40)
