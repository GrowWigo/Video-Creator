# Kids Story Video Creator
Claude Code agent `kids-video-agent` (`.claude/agents/`) Hindi cartoon story banata hai: 1 long video (<=299s) + 3-8 Shorts (40-50s).

Setup: `npm i && pip install gTTS edge-tts` (ffmpeg needed), then `bash scripts/make_sfx.sh`. Background music: `public/music/bg.mp3`. Style rules: `STYLE.md`.
Use: Claude Code me bolo: "kids-video-agent se <topic> pe video banao".
Pipeline: story.json -> `scripts/voice.py` -> `scripts/validate.js` -> `scripts/render_all.sh`.
Note: Remotion `staticFile("stories/<slug>/story.json")` ke liye `render_all.sh` pehle `public/stories/<slug>` me copy karta hai.
