// Usage: node scripts/suggest_shorts.js <slug>  -> greedy non-overlapping 40-50s scene ranges, writes story.shorts (max 8)
const fs = require("fs"), slug = process.argv[2];
const f = `data/stories/${slug}/story.json`, s = JSON.parse(fs.readFileSync(f));
const out = []; let i = 0;
while (i < s.scenes.length && out.length < 8) {
  let t = 0, j = i;
  while (j < s.scenes.length && t + s.scenes[j].duration <= 50) { t += s.scenes[j].duration; j++; if (t >= 40) break; }
  if (t >= 40 && t <= 50) { out.push({ name: `m${out.length + 1}`, from: s.scenes[i].id, to: s.scenes[j - 1].id }); i = j; } else i++;
}
s.shorts = out; fs.writeFileSync(f, JSON.stringify(s, null, 1)); console.log(out.length, "shorts");
