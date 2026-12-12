// Usage: node scripts/validate.js <slug>  -> exit 1 on any limit violation
const fs = require("fs");
const slug = process.argv[2];
const { limits: L } = JSON.parse(fs.readFileSync("config/channel.json"));
const s = JSON.parse(fs.readFileSync(`data/stories/${slug}/story.json`));
const err = [];
if (s.scenes.some(x => !x.duration)) err.push("duration missing: pehle voice.py chalao");
const d = id => s.scenes.find(x => x.id === id);
const total = s.scenes.reduce((a, x) => a + (x.duration || 0), 0);
if (total < L.longMinSec || total > L.longMaxSec) err.push(`long ${total.toFixed(1)}s, allowed ${L.longMinSec}-${L.longMaxSec}`);
if (s.shorts.length < L.shortsMin || s.shorts.length > L.shortsMax) err.push(`shorts ${s.shorts.length}, allowed ${L.shortsMin}-${L.shortsMax}`);
for (const sh of s.shorts) {
  const i = s.scenes.findIndex(x => x.id === sh.from), j = s.scenes.findIndex(x => x.id === sh.to);
  if (i < 0 || j < i) { err.push(`${sh.name}: bad range`); continue; }
  const t = s.scenes.slice(i, j + 1).reduce((a, x) => a + x.duration, 0);
  if (t < L.shortMinSec || t > L.shortMaxSec) err.push(`${sh.name}: ${t.toFixed(1)}s, allowed ${L.shortMinSec}-${L.shortMaxSec}`);
}
console.log(err.length ? "FAIL\n- " + err.join("\n- ") : `PASS long=${total.toFixed(1)}s shorts=${s.shorts.length}`);
process.exit(err.length ? 1 : 0);
