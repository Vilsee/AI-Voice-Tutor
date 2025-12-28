import pygame
import time
import os

def play_audio(file_path):
    if not os.path.exists(file_path):
        print("Audio file not found")
        return

    pygame.mixer.init()
    pygame.mixer.music.load(file_path)
    pygame.mixer.music.play()

    print("Playing audio...")

    while pygame.mixer.music.get_busy():
        time.sleep(0.1)

    pygame.mixer.music.stop()
    pygame.mixer.quit()
    print("Audio finished")


if __name__ == "__main__":
    play_audio("response.mp3")
