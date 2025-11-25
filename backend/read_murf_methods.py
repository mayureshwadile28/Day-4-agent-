from livekit.plugins import murf
import inspect
from dotenv import load_dotenv

load_dotenv(".env.local")

print("--- INIT ---")
try:
    print(inspect.getsource(murf.TTS.__init__))
except:
    pass

print("\n--- SYNTHESIZE ---")
try:
    print(inspect.getsource(murf.TTS.synthesize))
except:
    pass
