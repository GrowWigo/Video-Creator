import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import channel from "../config/channel.json";
import { fall, floatUp, grav, hop, toss } from "./physics";
import { Background, Foreground } from "./art/Background";
import { CHAR, Pose } from "./art/Characters";
import { ITEM, ITEM_BOX } from "./art/Items";
import { Tree } from "./art/Tree";

export type CharRef = string | { id: string; act?: string; lvl?: number; x?: number; mood?: Pose["mood"] };
export type Item = { e: string; x: number; mode?: "ground" | "drop" | "float" | "stuck" | "held" | "high" | "toss" | "plop" | "drift"; sc?: number; on?: string; d?: number; y?: number; c?: string };
export type Scene = { id: string; bg: string; chars: CharRef[]; narration: string; caption: string; items?: Item[]; sfx?: string; speaker?: string; duration: number; cam?: "wide" | "push" | "close" | "pan" };

const FONT = '"Noto Sans Devanagari","FreeSans",sans-serif';
const norm = (c: CharRef) => (typeof c === "string" ? { id: c } : c) as { id: string; act?: string; lvl?: number; x?: number; mood?: Pose["mood"] };
const MOOD: Record<string, Pose["mood"]> = { cheer: "happy", sad: "sad", climb: "determined", wobble: "worry", tumble: "surprise", sneeze: "sneeze", jump: "determined" };
const TREE_W = 1.5; // tree width in S units

export const SceneView: React.FC<{ s: Scene; slug: string; vertical: boolean; idx?: number; thumb?: string }> = ({ s, slug, vertical, idx = 0, thumb }) => {
  const f = useCurrentFrame();
  const { fps, width: W, height: H } = useVideoConfig();
  const t = f / fps;
  const maxLvl = Math.max(0, ...s.chars.map((c) => (typeof c === "string" ? 0 : c.lvl ?? 0)));
  const S = (vertical ? 370 : 400) * (maxLvl >= 2 ? 0.7 : 1);
  const CW = S * 0.85, CH = CW * 1.4, FEET = CH * 0.976, STEP = S * 0.86;
  const groundY = H * (vertical ? 0.68 : 0.74);
  const chars = s.chars.map(norm), n = chars.length, g = grav(S);
  const speaking = t < s.duration - 0.6, speaker = s.speaker ?? chars[0].id;
  const zoom = 1 + 0.04 * (t / s.duration);
  const hasTree = (s.items ?? []).some((q) => q.e === "🌳");

  const actors = chars.map((c, i) => {
    const lo = hasTree ? 0.16 : vertical ? 0.27 : 0.22, span = hasTree ? 0.4 : vertical ? 0.46 : 0.56;
    const x = (c.x ?? (n === 1 ? (hasTree ? 0.35 : 0.5) : lo + (span * i) / (n - 1))) * W;
    const lvl = c.lvl ?? 0, base = lvl * STEP;
    let h = base, dx = 0, rot = 0, sx = 1, sy = 1, thud = -1;
    const act = c.act ?? "idle", ti = t - i * 0.12, breathe = 1 + 0.012 * Math.sin(t * 3 + i);
    if (act === "hop" || act === "cheer") { const p = hop(Math.max(0, ti), S, act === "cheer" ? 0.5 : 0.32); h += p.h; sx = p.sx; sy = p.sy; if (act === "cheer") rot = Math.sin(ti * 9) * 5; }
    else if (act === "jump") { const T = 1.5, ph = ti % T; if (ph < 0.3) { sy = 1 - 0.14 * Math.sin((ph / 0.3) * Math.PI / 2); sx = 1 + (1 - sy) * 0.6; } else { const v = Math.sqrt(2 * g * S * 0.9), a = ph - 0.3; h += Math.max(0, v * a - 0.5 * g * a * a); sy = 1.06; sx = 0.96; } }
    else if (act === "sad") { rot = 3; sy = 0.97 * breathe; }
    else if (act === "climb") {
      const tc = 2.6, treeX = 0.74 * W;
      if (ti < tc) { const k = ti / tc; h += k * S * 1.3; dx = (treeX - x) * Math.min(1, k * 2) - S * 0.25 * Math.min(1, k * 2); rot = Math.sin(ti * 14) * 4; }
      else { const fl = fall(ti - tc, S * 1.3, S, 0.25); h += fl.h; dx = treeX - x - S * 0.25 + (ti - tc) * 40; sy = 1 - 0.13 * fl.squash; sx = 1 + 0.1 * fl.squash; thud = tc + fl.impactT; }
    } else if (act === "wobble") { rot = Math.sin(t * 11 + lvl) * (2 + (t / s.duration) * 8) * (0.4 + lvl * 0.6); }
    else if (act === "tumble") { const dir = [-1.2, 0.2, 1.3][lvl] ?? 0, k = Math.min(1, Math.max(0, t - 0.5)); const fl = fall(Math.max(0, t - 0.5 - (2 - lvl) * 0.05), base, S, 0.3); h = fl.h; sy = 1 - 0.13 * fl.squash; sx = 1 + 0.1 * fl.squash; rot = k * dir * 16; dx = k * dir * 110; thud = 0.5 + fl.impactT; }
    else if (act === "sneeze") { if (ti < 0.9) { rot = -(ti / 0.9) * 9; sy = 1 + 0.04 * (ti / 0.9); } else if (ti < 1.15) { rot = 14; sx = 1.1; sy = 0.92; } else { rot = 14 * Math.exp(-(ti - 1.15) * 5); } }
    else { sy = breathe; sx = 1 / Math.sqrt(breathe); }
    const air = h > base + 4;
    let aL = 8 + 4 * Math.sin(t * 2 + i), aR = aL;
    if (act === "cheer") aL = aR = 150 + 20 * Math.sin(ti * 12);
    else if (act === "hop") aL = aR = air ? 70 : 15;
    else if (act === "jump") aL = aR = air ? 120 : 10;
    else if (act === "sad") aL = aR = 4;
    else if (act === "climb") { aL = 165 + 12 * Math.sin(ti * 14); aR = 150 - 12 * Math.sin(ti * 14); }
    else if (act === "wobble") aL = aR = 85 + 12 * Math.sin(t * 11);
    else if (act === "tumble") { aL = 100 * Math.sin(t * 16); aR = -100 * Math.sin(t * 16); }
    else if (act === "sneeze") aL = aR = 30;
    const pose: Pose = { aL, aR, mood: c.mood ?? MOOD[act] ?? "smile", talk: c.id === speaker && speaking, blink: (t * 1000 + i * 900) % 3300 < 130, t };
    return { ...c, x: x + dx, h, rot, sx, sy, thud, bx: x, pose, lvl };
  });
  const pos = (id: string) => actors.find((a) => a.id === id) ?? actors[0];

  const items = (s.items ?? []).map((it, k) => {
    const d0 = it.d ?? 0, ti = Math.max(0, t - d0), size = S * (it.sc ?? 0.7) * (it.e === "🌳" ? TREE_W / 0.7 * 0.7 : 1), x = it.x * W;
    let h = 0, dx = 0, rot = 0, sc = 1, thud = -1, splashAt = -1;
    const base = it.mode ?? "ground";
    if (base === "drop") { const fl = fall(ti, groundY + size, S, 0.4); h = fl.h; rot = Math.min(1, ti * 2) * 20; thud = d0 + fl.impactT; }
    else if (base === "toss") { const p = toss(ti, S * 1.8, S, 0.35); h = p.h; rot = ti * 260 * Math.max(0, 1 - ti / 1.6); thud = d0 + p.impactT; }
    else if (base === "float") { const p = floatUp(ti, S); h = CH * 0.55 + p.h; dx = p.dx; rot = Math.sin(ti * 2.2) * 8; }
    else if (base === "plop") { const fl = fall(ti, groundY + size, S, 0); const imp = fl.impactT; h = ti < imp ? fl.h : -S * 0.06 + Math.sin(ti * 4) * 5; dx = ti < imp ? 0 : (ti - imp) * W * 0.05; rot = ti < imp ? ti * 90 : Math.sin(ti * 3) * 6; thud = ti < imp ? d0 + imp : -1; splashAt = d0 + imp; }
    else if (base === "drift") { dx = ti * W * 0.05; h = -S * 0.06 + Math.sin(ti * 4) * 5; rot = Math.sin(ti * 3) * 6; }
    else if (base === "stuck") { rot = Math.sin(t * 2.4) * 7; }
    else if (base === "held") { const a = pos(it.on ?? chars[0].id); dx = a.x - x + CW * 0.34; h = a.h + CH * 0.5 + Math.sin(t * 3) * 5; rot = Math.sin(t * 2) * 5; }
    else if (base === "high") { sc = spring({ frame: f - d0 * fps, fps, config: { damping: 7 } }); h = (it.y ?? 1.35) * S + CH * 0.3 + Math.sin(t * 3) * 8; }
    else { sc = spring({ frame: f, fps, config: { damping: 9 } }); }
    return { it, k, size, x: x + dx, h, rot, vis: t >= d0, sc, thud, base, splashAt, x0: x };
  });
  const tree = items.find((i) => i.it.e === "🌳");
  const treeH = tree ? tree.size * (400 / 300) : 0;

  const sfxList: { name: string; at: number }[] = [];
  if (s.sfx && s.sfx !== "none") sfxList.push({ name: s.sfx, at: 0 });
  actors.forEach((a) => a.thud > 0 && sfxList.push({ name: "thud", at: a.thud }));
  items.forEach((i) => i.splashAt > 0 && sfxList.push({ name: "splash", at: i.splashAt }));
  items.forEach((i) => i.thud > 0 && i.base !== "plop" && sfxList.push({ name: "thud", at: i.thud }));
  if (items.some((i) => i.base === "float")) sfxList.push({ name: "whoosh", at: 0.2 });
  const seen = new Set<string>();
  const sfx = sfxList.filter((q) => { const key = q.name + Math.round(q.at * 5); if (seen.has(key)) return false; seen.add(key); return true; }).slice(0, 4);

  const shadow = (cx: number, h: number, w: number) => { const k = 1 - Math.min(0.5, h / (S * 3)); return (
    <div style={{ position: "absolute", left: cx - (w * k) / 2, top: groundY - 11, width: w * k, height: 24, borderRadius: "50%", background: "rgba(20,40,10,0.3)", opacity: 1 - Math.min(0.6, h / (S * 2.5)), filter: "blur(4px)" }} />); };

  const artItem = (i: (typeof items)[number], bottomY: number) => {
    const box = ITEM_BOX[i.it.e] ?? [100, 100, 0], Art = ITEM[i.it.e], w = i.size, hh = (w * box[1]) / box[0];
    return (
      <div style={{ position: "absolute", left: i.x - w / 2, top: bottomY - hh, width: w, height: hh, transform: `rotate(${i.rot}deg) scale(${i.sc})`, transformOrigin: "50% 100%" }}>
        <svg width={w} height={hh} viewBox={`0 ${box[2]} ${box[0]} ${box[1]}`} style={{ overflow: "visible" }}>
          {Art ? <Art uid={`it${i.k}${s.id}`} c={i.it.c} t={t} /> : null}
        </svg>
      </div>);
  };

  const splash = items.filter((i) => i.splashAt > 0 && t - i.splashAt >= 0 && t - i.splashAt < 0.9).flatMap((i) => Array.from({ length: 10 }).map((_, q) => {
    const a = -Math.PI / 2 + (q / 9 - 0.5) * 1.6, v = S * (1.3 + (q % 3) * 0.35), tt = t - i.splashAt;
    return { x: i.x0 + Math.cos(a) * v * tt, y: groundY - 6 + Math.sin(a) * v * tt + 0.5 * g * tt * tt, o: 1 - tt / 0.9, r: 7 + (q % 3) * 3 };
  }));
  // camera: variety keeps kids' attention (wide -> push -> close -> pan)
  const cams = ["wide", "push", "pan", "close", "push", "wide"] as const;
  const cam = s.cam ?? (actors.some((a) => a.act === "cheer" || a.act === "tumble") ? "push" : actors.some((a) => a.act === "sad") ? "close" : cams[idx % cams.length]);
  const sp = pos(speaker), k = t / s.duration, vz = vertical ? 1.25 : 1;
  const crowd = n >= 3;
  const focusX = crowd ? W * 0.5 : cam === "pan" ? W * (0.4 + 0.2 * k) : cam === "wide" ? W * 0.5 : cam === "close" ? sp.x : (sp.x + W * 0.5) / 2;
  const focusY = groundY - CH * (cam === "close" ? 0.65 : 0.4);
  const camZoom = vz * (cam === "wide" ? 1 + 0.04 * k : crowd ? 1.04 + 0.06 * k : cam === "push" ? 1.05 + 0.2 * k : cam === "close" ? 1.4 + 0.05 * k : 1.18);
  const capBottom = vertical ? H * 0.2 : H * 0.06;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#8fd3ff" }}>
      <AbsoluteFill style={{ transform: `scale(${camZoom * interpolate(f, [0, 7], [1.05, 1], { extrapolateRight: "clamp" })})`, transformOrigin: `${focusX}px ${focusY}px` }}>
        <Background bg={s.bg} W={W} H={H} groundY={groundY} t={t} S={S} />
        {items.filter((i) => i.vis && i.base !== "held" && i.base !== "high").map((i) => {
          if (i.it.e === "🌳") return (
            <React.Fragment key={i.k}>{shadow(i.x, 0, i.size * 0.7)}
              <div style={{ position: "absolute", left: i.x - i.size / 2, top: groundY - treeH + 4, width: i.size, height: treeH }}>
                <svg width={i.size} height={treeH} viewBox="0 0 300 400" style={{ overflow: "visible" }}><Tree uid={"st" + s.id} t={t} tone={0.3} /></svg></div></React.Fragment>);
          if (i.base === "stuck") return <React.Fragment key={i.k}>{artItem(i, groundY - treeH * 0.78)}</React.Fragment>;
          return <React.Fragment key={i.k}>{(i.base === "ground" || i.base === "drop" || i.base === "toss") ? shadow(i.x, i.h, i.size * 0.8) : null}{artItem(i, groundY - i.h + 6)}</React.Fragment>;
        })}
        {actors.map((a) => <React.Fragment key={a.id + "s"}>{shadow(a.x, a.h, CW * 0.8)}</React.Fragment>)}
        {[...actors].sort((a, b) => a.lvl - b.lvl).map((a) => {
          const Ch = CHAR[a.id];
          return (
            <div key={a.id} style={{ position: "absolute", left: a.x - CW / 2, top: groundY - FEET - a.h, width: CW, height: CH, transform: `rotate(${a.rot}deg) scale(${a.sx},${a.sy})`, transformOrigin: `50% ${FEET}px` }}>
              <svg width={CW} height={CH} viewBox="0 0 300 420" style={{ overflow: "visible" }}><Ch p={a.pose} uid={a.id + s.id} /></svg>
            </div>);
        })}
        {actors.filter((a) => !a.lvl && (cam === "wide" || idx < 3)).map((a) => {
          const ch = (channel.characters as any)[a.id];
          return <div key={a.id + "n"} style={{ position: "absolute", left: a.bx - 120, width: 240, top: groundY + 26, opacity: a.h > S * 0.4 ? 0 : 1, textAlign: "center", fontFamily: FONT, fontSize: 50, fontWeight: 800, color: "#fff", paintOrder: "stroke fill", WebkitTextStroke: "8px #2b2b4a" }}>{ch.name}</div>;
        })}
        {items.filter((i) => i.vis && (i.base === "held" || i.base === "high")).map((i) => <React.Fragment key={i.k}>{artItem(i, groundY - i.h)}</React.Fragment>)}
        {splash.map((p, i) => <div key={i} style={{ position: "absolute", left: p.x - p.r, top: p.y - p.r, width: p.r * 2, height: p.r * 2, borderRadius: "50%", background: "radial-gradient(#fff,#8fd8ff)", border: "2px solid #2a8fe0", opacity: p.o }} />)}
        <Foreground bg={s.bg} W={W} H={H} groundY={groundY} t={t} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#fff", opacity: interpolate(f, [0, 6], [0.8, 0], { extrapolateRight: "clamp" }), pointerEvents: "none" }} />
      {thumb && <div style={{ position: "absolute", top: "4%", left: "4%", right: "4%", textAlign: "center", fontFamily: FONT, fontSize: 112, fontWeight: 900, lineHeight: 1.1, color: "#ffe14d", paintOrder: "stroke fill", WebkitTextStroke: "18px #2b1a5e", textShadow: "0 10px 0 rgba(0,0,0,.3)" }}>{thumb}</div>}
      {!thumb && <Audio src={staticFile(`audio/${slug}/${s.id}.mp3`)} />}
      {!thumb && sfx.map((q, i) => <Sequence key={i} from={Math.round(q.at * fps)} durationInFrames={fps * 2}><Audio src={staticFile(`sfx/${q.name}.wav`)} volume={0.6} /></Sequence>)}
      {!thumb && <div style={{ position: "absolute", bottom: capBottom, left: "6%", right: "6%", textAlign: "center", fontFamily: FONT, fontSize: vertical ? 84 : 72, fontWeight: 900, lineHeight: 1.15,
        color: "#fff", paintOrder: "stroke fill", WebkitTextStroke: "10px #2b2b4a", textShadow: "0 6px 0 rgba(0,0,0,.25)",
        opacity: interpolate(f, [0, 6], [0, 1], { extrapolateRight: "clamp" }), transform: `translateY(${interpolate(f, [0, 8], [24, 0], { extrapolateRight: "clamp" })}px)` }}>{s.caption}</div>}
    </AbsoluteFill>
  );
};

export const Story: React.FC<{ slug: string; scenes?: Scene[]; vertical?: boolean }> = ({ slug, scenes = [], vertical = false }) => {
  let start = 0;
  return (
    <AbsoluteFill>
      <Audio src={staticFile("music/bg.mp3")} volume={0.07} loop />
      {scenes.map((s, idx) => { const d = Math.round(s.duration * 30); const el = <Sequence key={s.id} from={start} durationInFrames={d}><SceneView s={s} slug={slug} vertical={vertical} idx={idx} /></Sequence>; start += d; return el; })}
    </AbsoluteFill>
  );
};

export const Thumb: React.FC<{ slug: string; scenes?: Scene[]; title?: string }> = ({ slug, scenes = [], title = "" }) => (
  <AbsoluteFill>{scenes[0] && <SceneView s={{ ...scenes[0], cam: "push", items: scenes[0].items }} slug={slug} vertical={false} thumb={title} />}</AbsoluteFill>
);
