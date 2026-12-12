// Usage: node scripts/flow_pack.js <slug>  -> out/<slug>/flow/prompts.md  (paste into Google Flow / Veo)
const fs = require("fs"), slug = process.argv[2];
const ch = JSON.parse(fs.readFileSync("config/channel.json")), st = JSON.parse(fs.readFileSync(`data/stories/${slug}/story.json`));
const STYLE = "2D painted children's storybook cartoon, Hindi kids moral-story channel look, bright saturated colors, dark warm outlines, soft gradient shading with rim light, big glossy expressive eyes, blush cheeks, layered painted background (glowing sun, soft clouds, distant tree line, river, swaying grass), smooth natural physics (real gravity, squash-and-stretch, bounces), gentle camera, no text, no subtitles, no logos, no dialogue audio";
const LOOK = {
  chintu: "Chintu: chubby brown teddy-bear boy standing upright, round ears with peach inner ear, cream belly, big glossy brown eyes, pink cheeks, orange-brown fur",
  bunny: "Bunny: white rabbit girl standing upright, long ears with pink inside, big blue eyes, pink belly, fluffy cotton tail, buck tooth",
  baby: "Munni: toddler girl, dark-brown hair with a curl on top and a small pink bow, blue onesie with a yellow star, rosy cheeks, big dark eyes",
};
const BG = { garden: "sunny green meadow with flowers", park: "sunny park with a dirt path and flowers", forest: "bright green forest edge with round and pine trees", river: "sunny riverbank with clear blue river and green hills", night: "starry night meadow with a big moon" };
const ACT = { idle: "stands happily, gently breathing", hop: "hops joyfully", cheer: "jumps and cheers with arms up", jump: "crouches then leaps high", sad: "stands sad, crying a little", climb: "climbs a tree trunk then slips and falls with a bounce", wobble: "wobbles nervously trying to keep balance", tumble: "tumbles down and lands on the grass laughing", sneeze: "leans back then sneezes loudly" };
const ITEM = { "🎈": "a red balloon", "🎁": "a pink gift box", "🧸": "a small teddy toy", "🍦": "an ice-cream cone", "🍎": "a red apple", "🍪": "a cookie", "🍫": "a chocolate bar", "🦋": "a purple butterfly", "💡": "a glowing idea light bulb", "🌳": "a big leafy tree", "🪵": "a long log", "🎠": "a swing set", "👆": "a sparkling star" };
const MODE = { drop: "falls from above and bounces", plop: "falls into the water with a splash and floats away with the current", float: "floats upward like a helium balloon", stuck: "is stuck at the top of the tree swaying", held: "is held in hand", toss: "is tossed up and falls back", drift: "drifts along the river", high: "hovers in the air", ground: "sits on the ground" };
const cam = { wide: "wide shot", push: "slow push-in", close: "close-up", pan: "slow pan" };
let o = `# Flow pack: ${st.title}\n\n## 1. STYLE LOCK (paste in every prompt)\n${STYLE}\n\n## 2. Character ingredients (generate each once as a reference image, reuse in all clips)\n`;
for (const [id, d] of Object.entries(LOOK)) o += `- **${id}**: ${d}. ${STYLE}. Full-body character sheet, front view, white background.\n`;
o += `\n## 3. Scene prompts (one clip each; Flow clips are ~8s - voice/captions are added by the repo)\n`;
for (const s of st.scenes) {
  const cs = s.chars.map((c) => (typeof c === "string" ? { id: c } : c));
  const who = cs.map((c) => `${(LOOK[c.id] || c.id).split(":")[0]} ${ACT[c.act || "idle"]}${c.lvl ? " (standing on top of the others)" : ""}`).join("; ");
  const items = (s.items || []).map((i) => `${ITEM[i.e] || i.e} ${MODE[i.mode || "ground"]}`).join("; ");
  o += `\n### ${s.id} (${s.duration || "?"}s) - "${s.caption}"\n${BG[s.bg] || s.bg}. ${who}.${items ? " " + items + "." : ""} Story moment: ${s.narration}\nCamera: ${cam[s.cam] || "gentle camera move"}. Keep characters identical to the reference ingredients. ${STYLE}.\nSave as: public/flow/${slug}/${s.id}.mp4\n`;
}
fs.mkdirSync(`out/${slug}/flow`, { recursive: true }); fs.writeFileSync(`out/${slug}/flow/prompts.md`, o);
console.log(`out/${slug}/flow/prompts.md`, st.scenes.length, "scene prompts");
