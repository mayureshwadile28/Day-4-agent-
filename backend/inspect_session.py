from livekit.agents import AgentSession
from livekit.plugins import murf
import inspect
from dotenv import load_dotenv

load_dotenv(".env.local")

print("Inspecting murf.TTS")
tts = murf.TTS(voice="en-US-matthew")
print(f"TTS Dict: {tts.__dict__}")

print("\nInspecting AgentSession")
# We can't easily instantiate AgentSession without a room, but we can inspect the class
print(f"AgentSession methods: {[m for m in dir(AgentSession) if not m.startswith('_')]}")

if hasattr(AgentSession, 'tts'):
    print("AgentSession has 'tts' property")
    # Check if it's a property with a setter
    prop = getattr(AgentSession, 'tts')
    if isinstance(prop, property):
        print(f"AgentSession.tts is a property. Setter: {prop.fset}")
    else:
        print("AgentSession.tts is not a standard property (might be an attribute on instance)")
