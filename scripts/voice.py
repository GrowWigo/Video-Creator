"""Har scene ka voiceover banata hai aur reel.json mein audio path + dur daal deta hai.
Usage: python scripts/voice.py data/reel.json   (pip install edge-tts; free Hinglish voice)
Scene mein "voice": "..." text ho to use bolta hai. Duration = audio length + 0.4s."""
import asyncio, json, subprocess, sys, pathlib
import edge_tts
VOICE = "hi-IN-MadhurNeural"  # female: hi-IN-SwaraNeural
async def main(p):
    d = json.load(open(p)); stem = pathlib.Path(p).stem; out = pathlib.Path("public/voice") / stem; out.mkdir(parents=True, exist_ok=True)
    for i, s in enumerate(d["scenes"]):
        if not s.get("voice"): continue
        f = out / f"s{i}.mp3"
        for a in range(5):
            try:
                await edge_tts.Communicate(s["voice"], VOICE, rate="+8%").save(str(f)); break
            except Exception:
                if a == 4: raise
                await asyncio.sleep(3 * (a + 1))
        dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(f)]))
        s["audio"] = f"voice/{stem}/s{i}.mp3"; s["dur"] = round(dur + 0.4, 2)
    json.dump(d, open(p, "w"), ensure_ascii=False, indent=1)
asyncio.run(main(sys.argv[1]))
