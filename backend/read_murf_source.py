from livekit.plugins import murf
import inspect
from dotenv import load_dotenv

load_dotenv(".env.local")

try:
    print(inspect.getsource(murf.TTS))
except Exception as e:
    print(f"Could not get source: {e}")
    print(f"Dir: {dir(murf.TTS)}")
