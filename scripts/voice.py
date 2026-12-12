#!/usr/bin/env python3
"""Hindi voiceover per scene (edge-tts) + sets scene duration. Usage: voice.py <slug>"""
import asyncio, json, subprocess, sys, pathlib
slug = sys.argv[1]
cfg = json.load(open("config/channel.json"))
p = pathlib.Path(f"data/stories/{slug}/story.json")
story = json.load(open(p))
out = pathlib.Path(f"public/audio/{slug}"); out.mkdir(parents=True, exist_ok=True)
def dur(f):
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(f)]))
async def tts(text, f):
    try:
        import edge_tts
        await edge_tts.Communicate(text, cfg["voice"], rate="-5%", pitch="+8Hz").save(str(f))
        if f.stat().st_size < 1000: raise RuntimeError("empty")
    except Exception:
        from gtts import gTTS  # fallback when edge-tts is unreachable
        gTTS(text, lang="hi").save(str(f))
async def main():
    for s in story["scenes"]:
        f = out / f"{s['id']}.mp3"
        await tts(s["narration"], f)
        s["duration"] = round(dur(f) + 0.6, 2)  # 0.6s pause: bachon ko samajhne ka time
asyncio.run(main())
json.dump(story, open(p, "w"), ensure_ascii=False, indent=2)
print("total", round(sum(s["duration"] for s in story["scenes"]), 1), "sec")
