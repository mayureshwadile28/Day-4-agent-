from livekit.plugins import murf
import inspect
import os
from dotenv import load_dotenv

load_dotenv(".env.local")

print("Inspecting murf.TTS")
tts = murf.TTS(voice="en-US-matthew")
print(f"TTS Object: {tts}")
print(f"Dir: {dir(tts)}")

if hasattr(tts, 'options'):
    print(f"Options: {tts.options}")
    print(f"Options Dir: {dir(tts.options)}")

try:
    tts.voice = "en-US-alicia"
    print("Successfully set tts.voice")
except Exception as e:
    print(f"Failed to set tts.voice: {e}")

try:
    tts.options.voice = "en-US-alicia"
    print("Successfully set tts.options.voice")
except Exception as e:
    print(f"Failed to set tts.options.voice: {e}")
