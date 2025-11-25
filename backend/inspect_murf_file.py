from livekit.plugins import murf
import inspect
from dotenv import load_dotenv
import json

load_dotenv(".env.local")

tts = murf.TTS(voice="en-US-matthew")

info = {
    "dir": dir(tts),
    "dict": {k: str(v) for k, v in tts.__dict__.items()}
}

with open("murf_inspection.json", "w") as f:
    json.dump(info, f, indent=2)
