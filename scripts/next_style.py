"""Agent har naye reel se pehle chalao: python3 scripts/next_style.py  -> style name print karta hai.
Pichle 2 reels ka style repeat nahi hota. Log: data/style-log.json"""
import json, pathlib, random, datetime
STYLES = ["swiss", "spotlight", "uistory", "dark3d", "light"]
p = pathlib.Path("data/style-log.json"); log = json.loads(p.read_text()) if p.exists() else []
recent = [x["style"] for x in log[-2:]]
pick = random.choice([s for s in STYLES if s not in recent])
log.append({"date": datetime.date.today().isoformat(), "style": pick}); p.write_text(json.dumps(log, indent=1))
print(pick)
