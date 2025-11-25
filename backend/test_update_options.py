from livekit.plugins import murf
from dotenv import load_dotenv

load_dotenv(".env.local")

tts = murf.TTS(voice="en-US-matthew")
print(f"Initial voice: {tts._opts.voice}")

if hasattr(tts, 'update_options'):
    print("Has update_options")
    try:
        tts.update_options(voice="en-US-alicia")
        print(f"Updated voice: {tts._opts.voice}")
    except Exception as e:
        print(f"Failed to update options: {e}")
else:
    print("No update_options method")
