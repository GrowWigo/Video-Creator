---
name: growwigo-reel
description: Growwigo ke liye daily Instagram reel banata hai - trending AI/marketing topic research, Hinglish script, kinetic-text motion video (Remotion) aur MP4 output. Use jab user "reel banao", "daily content", "trending topic research" ya "/growwigo-reel" bole.
---
# Growwigo Reel Agent (Hinglish, tokens kam use karo)

Brand: dark #0A0A0A + yellow #FFD500, logo `public/brand/`. Audience default: Indian SMB owners, marketers, freelancers jo AI se grow karna chahte hain. Output `out/YYYY-MM-DD/`.

## Step 1 - Research (WebSearch, standard mode)
- Pichle 7 din ka trending: naye AI launches (Claude, Gemini, GPT, Veo, Sora...), free tools, AI marketing/ads/automation news. Sources: X, Reddit (r/artificial, r/marketing, r/ClaudeAI), HackerNews, YouTube trending, Product Hunt.
- Competitors ka pattern dekho (public posts/reels): professorglitch.automation, munnasamjhao, gaurav.shares, aiwithankit, myselfrachit, beyondtahir, ai_ankitarora. Note karo: kaunse topics/hooks repeat ho rahe hain.
- 5 topics ko score do (1-5): trending-ness, Growwigo relevance, competitor gap, visual banne layak. Top 1 choose karo. `out/DATE/research.md` mein table + reason likho (short).

## Step 1b - Official media (MUST, jab bhi koi naya product/model ho)
WebSearch (allowed_domains = official site: blog.google, openai.com, anthropic.com, deepmind.google ...) se official launch page dhundo, phir:
`NODE_PATH=$(npm root -g) node scripts/fetch_media.js <official-url> <slug>`
-> `public/media/<slug>/` mein screenshots, images, mp4/GIF/PDF + `manifest.json` (title, description, page text). Facts SIRF manifest/page text se lo. Videos ke frames ffmpeg se nikaal ke dekho, best clips chuno, aur `media` scene mein use karo (`src`, `startFrom` sec, `ratio`, `source`). Scene mein "Official demo - <site>" label auto aata hai. Media gitignored hai (copyright) - sirf news/commentary ke liye, source dikhao.

## Step 2 - Script (`out/DATE/script.md`)
25-40 sec, 4-6 scenes. Structure:
1. HOOK (0-3s): pattern interrupt / number / "free" / "ab ye band" - viewer ki problem ya FOMO. Max 8 words.
2. CONTEXT (3-8s): kya hua + viewer ke liye kyun matter karta hai ("tumhare ads / leads / time pe asar").
3. VALUE (8-25s): 2-3 points, har ek relatable Indian business example ke saath, 1 line each.
4. PAYOFF: ek actionable step jo viewer aaj kar sake.
5. CTA (last 3s): "Follow @growwigo daily AI growth tips ke liye" + comment keyword.
Tone: Hinglish, "tum", short sentences, koi jargon nahi. Har scene ka `voice` text bolne layak likho.

## Style rotation (MUST - har video alag look)
Script likhne se pehle: `python3 scripts/next_style.py` -> style milta hai (pichle 2 repeat nahi). `reel.json` mein `"style": "<naam>"` aur `"tag": "<short topic>"` daalo. Theme (yellow/black/white, logo) sab styles mein same; sirf visual grammar badalta hai:
- `swiss`: full-bleed colour blocks, morphing shapes, halftone dots, marquee band, mono corner labels (Bauhaus motion reel).
- `spotlight`: black room + light-beam reveal, bold sans + gold italic script word, floating icon chips (luxury editorial).
- `uistory`: cream grid, STEP badges, marker-highlight headline, animated UI mockups (prompt box, phone with official clip, checklist, comment bubble).
- `dark3d`: dark + 3D gold floaters/logo. `light`: set `"theme":"light"`, minimal.
Naya style chahiye to `src/styles/<naam>.tsx` banao (scenes: hook, point, media, cards, comment, cta) aur `STYLES` + `scripts/next_style.py` mein add karo. Render: `scripts/render_all.sh <style...>` (data/reel-<style>.json).

## Step 3 - Video
`data/reel.json` banao (scene types: hook (3D logo), point, cards (3D tilt), media (official video in 3D card), cta (3D logo). Transitions (slide/wipe/flip/fade), 3D gold floaters, blur-in text, vignette+grain automatic - dekho `src/Reel.tsx`). Phir:
```
python scripts/voice.py data/reel.json   # voiceover + auto durations (edge-tts)
npm run render                            # -> out/reel.mp4
```
Render ke baad 3-4 frames ffmpeg se nikaal ke check karo (text cut/overflow). File ko `out/DATE/reel.mp4` mein rename karo.
Captions: scene text khud on-screen hota hai (kinetic). Music: `music` field mein `public/music/x.mp3` path do (royalty-free).

## Step 4 - Image post (optional, same topic)
`data/post.json` edit karo, phir `npm run still` -> `out/post.png` (1080x1350).

## Voice
`voice` text Devanagari-Hinglish mein likho (English words bhi Devanagari mein, jaise "जेमिनी") taaki Hindi voice sahi bole. `cap` = Roman Hinglish caption (word highlight). Env: `SSL_CERT_FILE=/root/.ccr/ca-bundle.crt`.
One-shot: `npm run make`. Pending items: `PENDING.md`.

## Post-process (ffmpeg-skill)
Render ke baad `/ffmpeg-skill` use karo: Instagram Reels export + loudness (-14 LUFS), `check.py` se platform check, `look.py` se contact-sheet preview, `caption.py` se extra subtitles.

## Rules
- Fake stats/claims mat likho; sources research.md mein do.
- Har video ke baad 3 caption + 5 hashtag options do.
