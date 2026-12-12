import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import channel from "../config/channel.json";
import { fall, floatUp, grav, hop } from "./physics";

export type CharRef = string | { id: string; act?: string; lvl?: number; x?: number };
export type Item = { e: string; x: number; mode?: "ground" | "drop" | "float" | "stuck" | "held" | "high"; sc?: number; on?: string; d?: number; y?: number };
export type Scene = { id: string; bg: string; chars: CharRef[]; narration: string; caption: string; items?: Item[]; sfx?: string; speaker?: string; duration: number };

const FONT = '"Noto Sans Devanagari","FreeSans","Noto Color Emoji",sans-serif';
const SKY: Record<string, [string, string, string]> = {
  garden: ["#8fd3ff", "#d4f3ff", "#7ccf6a"], park: ["#9ee4ff", "#e3f8ff", "#8ad66b"], room: ["#ffe6a7", "#ffd9e4", "#d9a066"],
  night: ["#2c3e8f", "#6a4c93", "#3d6b4f"], kitchen: ["#fff3b0", "#ffe0c2", "#e8b88a"], school: ["#cfe8ff", "#fff1a8", "#9bd36b"],
};
const norm = (c: CharRef) => (typeof c === "string" ? { id: c } : c) as { id: string; act?: string; lvl?: number; x?: number };
const TREE = 2.6; // tree size in character units

const Em: React.FC<{ e: string; size: number; style?: React.CSSProperties }> = ({ e, size, style }) => (
  <div style={{ fontSize: size, lineHeight: 1, width: size, height: size, textAlign: "center", fontFamily: FONT, ...style }}>{e}</div>
);

const SceneView: React.FC<{ s: Scene; slug: string; vertical: boolean }> = ({ s, slug, vertical }) => {
  const f = useCurrentFrame();
  const { fps, width: W, height: H } = useVideoConfig();
  const t = f / fps;
  const S = vertical ? 300 : 290;
  const groundY = H * (vertical ? 0.66 : 0.74);
  const [top, mid, grass] = SKY[s.bg] ?? SKY.garden;
  const chars = s.chars.map(norm);
  const n = chars.length;
  const g = grav(S);
  const speaking = t < s.duration - 0.6;
  const speaker = s.speaker ?? chars[0].id;
  const zoom = 1 + 0.04 * (t / s.duration);

  // ---- actors ----
  const actors = chars.map((c, i) => {
    const hasTree = (s.items ?? []).some((q) => q.e === "🌳"); const lo = hasTree ? 0.16 : 0.22, span = hasTree ? 0.4 : 0.56;
    const x = (c.x ?? (n === 1 ? (hasTree ? 0.35 : 0.5) : lo + (span * i) / (n - 1))) * W;
    const lvl = c.lvl ?? 0;
    let h = lvl * S * 0.78, dx = 0, rot = 0, sx = 1, sy = 1, thud = -1;
    const act = c.act ?? "idle", ti = t - i * 0.12;
    const breathe = 1 + 0.015 * Math.sin(t * 3 + i);
    if (act === "hop" || act === "cheer") {
      const p = hop(Math.max(0, ti), S, act === "cheer" ? 0.5 : 0.32);
      h += p.h; sx = p.sx; sy = p.sy; if (act === "cheer") rot = Math.sin(ti * 9) * 6;
    } else if (act === "jump") { // anticipation crouch then big leap, repeated
      const T = 1.5, ph = ti % T;
      if (ph < 0.3) { sy = 1 - 0.18 * Math.sin((ph / 0.3) * Math.PI / 2); sx = 1 + 0.1 * (1 - sy) * 4; }
      else { const v = Math.sqrt(2 * g * S * 0.9), a = ph - 0.3; h += Math.max(0, v * a - 0.5 * g * a * a); sy = 1.08; sx = 0.95; }
    } else if (act === "sad") { rot = 5; sy = 0.96 * breathe; dx = Math.sin(t * 1.5) * 2; }
    else if (act === "climb") { // climb trunk slowly, lose grip, fall with gravity
      const tc = 2.6, treeX = 0.74 * W;
      if (ti < tc) { const k = ti / tc; h += k * S * 1.3; dx = (treeX - x) * Math.min(1, k * 2) - S * 0.3 * Math.min(1, k * 2); rot = Math.sin(ti * 14) * 5; }
      else { const fl = fall(ti - tc, S * 1.3, S, 0.25); h += fl.h; dx = (treeX - x) - S * 0.3 + (ti - tc) * 40; sy = 1 - 0.15 * fl.squash; sx = 1 + 0.12 * fl.squash; if (ti - tc > fl.impactT && thud < 0) thud = tc + fl.impactT; thud = tc + fl.impactT; }
    } else if (act === "wobble") { rot = Math.sin(t * 11 + lvl) * (2 + (t / s.duration) * 9) * (0.4 + lvl * 0.6); }
    else if (act === "tumble") { // stack collapses: everyone falls from their level, spins a bit
      const delay = (2 - lvl) * 0.05; const fl = fall(Math.max(0, t - 0.5 - delay), lvl * S * 0.78, S, 0.3);
      h = fl.h; sy = 1 - 0.15 * fl.squash; sx = 1 + 0.12 * fl.squash; const dir = [-1.2, 0.2, 1.3][lvl] ?? 0, k = Math.min(1, Math.max(0, t - 0.5)); rot = k * dir * 16; dx = k * dir * 110; thud = 0.5 + fl.impactT;
    } else { sy = breathe; sx = 1 / Math.sqrt(breathe); }
    const air = h > lvl * S * 0.78 + 4;
    let aL = 8 + 4 * Math.sin(t * 2 + i), aR = aL;
    if (act === "cheer") aL = aR = 150 + 20 * Math.sin(ti * 12);
    else if (act === "hop") aL = aR = air ? 70 : 15;
    else if (act === "jump") aL = aR = air ? 120 : 10;
    else if (act === "sad") aL = aR = 4;
    else if (act === "climb") { aL = 165 + 12 * Math.sin(ti * 14); aR = 150 - 12 * Math.sin(ti * 14); }
    else if (act === "wobble") aL = aR = 85 + 12 * Math.sin(t * 11);
    else if (act === "tumble") { aL = 100 * Math.sin(t * 16); aR = -100 * Math.sin(t * 16); }
    if (c.id === speaker && speaking) sy *= 1 + 0.025 * Math.abs(Math.sin(t * 13)); // talk bounce
    return { ...c, x: x + dx, h, rot, sx, sy, thud, bx: x, aL, aR };
  });
  const pos = (id: string) => actors.find((a) => a.id === id) ?? actors[0];

  // ---- items ----
  const items = (s.items ?? []).map((it, k) => {
    const ti = Math.max(0, t - (it.d ?? 0)), size = S * (it.sc ?? 0.7), x = it.x * W;
    let h = 0, dx = 0, rot = 0, vis = t >= (it.d ?? 0), sc = 1, thud = -1;
    const base = it.mode ?? "ground";
    if (base === "drop") { const fl = fall(ti, groundY + size, S, 0.4); h = fl.h; rot = Math.min(1, ti * 2) * 20; thud = (it.d ?? 0) + fl.impactT; }
    else if (base === "float") { const p = floatUp(ti, S); h = S * 0.9 + p.h; dx = p.dx; rot = Math.sin(ti * 2.2) * 8; }
    else if (base === "stuck") { rot = Math.sin(t * 2.4) * 7; }
    else if (base === "held") { const a = pos(it.on ?? chars[0].id); dx = a.x - x + S * 0.38; h = a.h + S * 0.95 + Math.sin(t * 3) * 6; }
    else if (base === "high") { sc = spring({ frame: f - (it.d ?? 0) * fps, fps, config: { damping: 7 } }); h = (it.y ?? 1.35) * S + Math.sin(t * 3) * 8; }
    else if (base === "ground") { sc = spring({ frame: f, fps, config: { damping: 9 } }); }
    return { it, k, size, x: x + dx, h, rot, vis, sc, thud, base };
  });
  const tree = items.find((i) => i.it.e === "🌳");
  const treeTop = (tree ? tree.size : 0) * 0.82;

  const sfxList: { name: string; at: number }[] = [];
  if (s.sfx && s.sfx !== "none") sfxList.push({ name: s.sfx, at: 0 });
  actors.forEach((a) => a.thud > 0 && sfxList.push({ name: "thud", at: a.thud }));
  items.forEach((i) => i.thud > 0 && sfxList.push({ name: "thud", at: i.thud }));
  if (items.some((i) => i.base === "float")) sfxList.push({ name: "whoosh", at: 0.2 });
  const seen = new Set<string>();
  const sfx = sfxList.filter((q) => { const key = q.name + Math.round(q.at * 5); if (seen.has(key)) return false; seen.add(key); return true; }).slice(0, 4);

  const shadow = (cx: number, h: number, w: number) => (
    <div style={{ position: "absolute", left: cx - (w * (1 - Math.min(0.5, h / (S * 3)))) / 2, top: groundY - 10, width: w * (1 - Math.min(0.5, h / (S * 3))),
      height: 22, borderRadius: "50%", background: "rgba(0,0,0,0.22)", opacity: 1 - Math.min(0.6, h / (S * 2.5)), filter: "blur(3px)" }} />
  );

  const capBottom = vertical ? H * 0.2 : H * 0.07;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(${top},${mid})`, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 70%" }}>
        {/* sun/moon + clouds drifting at constant speed */}
        {s.bg === "night" ? <div style={{ position: "absolute", left: W * 0.08, top: H * 0.07 }}><Em e="🌙" size={S * 0.6} /></div>
          : <div style={{ position: "absolute", left: W * 0.08, top: H * 0.07, width: S * 0.55, height: S * 0.55, borderRadius: "50%", background: "radial-gradient(#fff6a8,#ffd43b)", boxShadow: `0 0 ${60 + 10 * Math.sin(t * 2)}px 20px rgba(255,220,80,.6)` }} />}
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", top: H * (0.1 + 0.07 * i), left: ((((i * 0.37 * W + t * (18 + i * 6)) % (W + 300)) + (W + 300)) % (W + 300)) - 200, opacity: 0.9 }}>
            <Em e="☁️" size={S * (0.55 + 0.15 * i)} />
          </div>
        ))}
        {/* ground */}
        <div style={{ position: "absolute", left: -50, right: -50, top: groundY - 30, bottom: -50, background: `linear-gradient(${grass},${grass}dd)`, borderTopLeftRadius: "60% 40px", borderTopRightRadius: "60% 40px" }} />
        {/* world items (behind actors) */}
        {items.filter((i) => i.vis && i.base !== "held" && i.base !== "high").map((i) => (
          <React.Fragment key={i.k}>
            {i.base === "ground" || i.base === "drop" ? shadow(i.x, i.h, i.size * 0.8) : null}
            <div style={{ position: "absolute", left: i.x - i.size / 2,
              top: i.base === "stuck" ? groundY - treeTop - i.size * 0.5 : groundY - i.size * 0.92 - i.h,
              transform: `rotate(${i.rot}deg) scale(${i.sc})`, transformOrigin: "50% 100%" }}>
              <Em e={i.it.e} size={i.size} />
            </div>
          </React.Fragment>
        ))}
        {/* actors with ground shadows */}
        {actors.map((a) => (
          <React.Fragment key={a.id}>{shadow(a.x, a.h, S * 0.7)}</React.Fragment>
        ))}
        {[...actors].sort((a, b) => (a.lvl ?? 0) - (b.lvl ?? 0)).map((a) => {
          const ch = (channel.characters as any)[a.id];
          const HS = S * 0.55, B = S * 0.92, tt = B - S * 0.13 - S * 0.36, col = ch.color, dark = "rgba(0,0,0,.18)";
          const arm = (left: boolean, ang: number) => (
            <div style={{ position: "absolute", left: left ? S * 0.25 : S * 0.63, top: tt + S * 0.04, width: S * 0.12, height: S * 0.3, borderRadius: S * 0.06, background: col, boxShadow: `inset -4px -4px 0 ${dark}`,
              transformOrigin: "50% 12%", transform: `rotate(${left ? ang : -ang}deg)` }} />
          );
          return (
            <div key={a.id} style={{ position: "absolute", left: a.x - S / 2, top: groundY - B - a.h, width: S, height: S,
              transform: `rotate(${a.rot}deg) scale(${a.sx},${a.sy})`, transformOrigin: `50% ${B}px` }}>
              {[0.3, 0.53].map((lx, k) => <div key={k} style={{ position: "absolute", left: S * lx, top: B - S * 0.13, width: S * 0.17, height: S * 0.13, borderRadius: "50% 50% 40% 40%", background: col, filter: "brightness(.85)" }} />)}
              {arm(true, a.aL)}{arm(false, a.aR)}
              <div style={{ position: "absolute", left: S * 0.3, top: tt, width: S * 0.4, height: S * 0.36, borderRadius: "38%", background: col, boxShadow: `inset -8px -8px 0 ${dark}` }}>
                <div style={{ margin: "22% auto 0", width: "55%", height: "55%", borderRadius: "50%", background: "rgba(255,255,255,.35)" }} />
              </div>
              <div style={{ position: "absolute", left: (S - HS) / 2, top: tt - HS * 0.9 + S * 0.04 }}><Em e={ch.emoji} size={HS} /></div>
            </div>
          );
        })}
        {actors.filter((a) => !a.lvl).map((a) => {
          const ch = (channel.characters as any)[a.id];
          return (
            <div key={a.id + "n"} style={{ position: "absolute", left: a.bx - 120, width: 240, top: groundY + 26, opacity: a.h > S * 0.4 ? 0 : 1, textAlign: "center", fontFamily: FONT, fontSize: 46, fontWeight: 800, color: "#fff", paintOrder: "stroke fill", WebkitTextStroke: "8px #2b2b4a" }}>{ch.name}</div>
          );
        })}
        {/* floating / held / high items (in front) */}
        {items.filter((i) => i.vis && (i.base === "held" || i.base === "high")).map((i) => (
          <div key={i.k} style={{ position: "absolute", left: i.x - i.size / 2, top: groundY - S * 0.92 - i.h, transform: `scale(${i.sc}) rotate(${i.rot}deg)` }}>
            <Em e={i.it.e} size={i.size} />
          </div>
        ))}
      </AbsoluteFill>
      <Audio src={staticFile(`audio/${slug}/${s.id}.mp3`)} />
      {sfx.map((q, i) => (
        <Sequence key={i} from={Math.round(q.at * fps)} durationInFrames={fps * 2}><Audio src={staticFile(`sfx/${q.name}.wav`)} volume={0.6} /></Sequence>
      ))}
      <div style={{ position: "absolute", bottom: capBottom, left: "6%", right: "6%", textAlign: "center", fontFamily: FONT, fontSize: vertical ? 84 : 72, fontWeight: 900, lineHeight: 1.15,
        color: "#fff", paintOrder: "stroke fill", WebkitTextStroke: "10px #2b2b4a", textShadow: "0 6px 0 rgba(0,0,0,.25)",
        opacity: interpolate(f, [0, 6], [0, 1], { extrapolateRight: "clamp" }), transform: `translateY(${interpolate(f, [0, 8], [24, 0], { extrapolateRight: "clamp" })}px)` }}>
        {s.caption}
      </div>
    </AbsoluteFill>
  );
};

export const Story: React.FC<{ slug: string; scenes?: Scene[]; vertical?: boolean }> = ({ slug, scenes = [], vertical = false }) => {
  let start = 0;
  return (
    <AbsoluteFill>
      <Audio src={staticFile("music/bg.mp3")} volume={0.07} loop />
      {scenes.map((s) => {
        const d = Math.round(s.duration * 30);
        const el = <Sequence key={s.id} from={start} durationInFrames={d}><SceneView s={s} slug={slug} vertical={vertical} /></Sequence>;
        start += d;
        return el;
      })}
    </AbsoluteFill>
  );
};
