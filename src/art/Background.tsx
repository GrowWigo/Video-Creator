import React from "react";
import { rng } from "./rng";
import { Tree } from "./Tree";

type Env = { top: string; mid: string; hill1: string; hill2: string; grass: string; grass2: string; night?: boolean; river?: boolean; pine?: number };
const ENV: Record<string, Env> = {
  garden: { top: "#59b8f2", mid: "#d6f1ff", hill1: "#9fd6a8", hill2: "#6fbf6f", grass: "#7ed957", grass2: "#4fae3f" },
  park: { top: "#4fb0f0", mid: "#e3f6ff", hill1: "#a8dcae", hill2: "#74c46a", grass: "#86df5a", grass2: "#55b445" },
  forest: { top: "#6ec0f0", mid: "#e0f4ee", hill1: "#8cc9a0", hill2: "#4f9f5f", grass: "#6bcf52", grass2: "#3f9a3f", pine: 0.7 },
  river: { top: "#5ab8f2", mid: "#d9f3ff", hill1: "#9ad6a6", hill2: "#6bbd6b", grass: "#7ad957", grass2: "#4fae3f", river: true },
  night: { top: "#17245e", mid: "#4a3b8f", hill1: "#2c4f6b", hill2: "#25503f", grass: "#2f7a4e", grass2: "#205a3a", night: true },
};
const hills = (W: number, y: number, amp: number, seed: number, off: number) => {
  const R = rng(seed), pts: number[] = []; for (let i = 0; i < 6; i++) pts.push(R());
  let d = `M-50,${y + amp * 2} L-50,${y}`; const n = 40;
  for (let i = 0; i <= n; i++) { const x = -50 + ((W + 100) * i) / n, k = (i / n) * 5, a = Math.floor(k), f = k - a, v = pts[a] * (1 - f) + pts[a + 1] * f; d += ` L${x},${y - v * amp + off}`; }
  return d + ` L${W + 50},${y + amp * 2}Z`;
};

export const Background: React.FC<{ bg: string; W: number; H: number; groundY: number; t: number; S: number }> = ({ bg, W, H, groundY, t, S }) => {
  const E = ENV[bg] ?? ENV.garden;
  const horizon = groundY - S * 0.35;
  const R = rng(11);
  const clouds = [0, 1, 2, 3].map((i) => ({ y: H * (0.08 + 0.07 * i) + (i % 2) * 20, s: 0.8 + i * 0.25, x0: i * 0.31 * W, v: 14 + i * 5 }));
  const trees = Array.from({ length: Math.ceil(W / 90) }).map((_, i) => ({ x: i * 90 + R() * 40, s: 0.55 + R() * 0.4, pine: R() < (E.pine ?? 0.25), tone: R() }));
  const near = Array.from({ length: Math.ceil(W / 220) }).map((_, i) => ({ x: i * 220 + R() * 120, s: 0.9 + R() * 0.5, pine: R() < (E.pine ?? 0.25) * 0.8, tone: R() }));
  const flowers = Array.from({ length: 26 }).map(() => ({ x: R() * W, y: groundY + 40 + R() * (H - groundY - 40), c: ["#ff6b9d", "#ffd43b", "#fff", "#c86bff"][Math.floor(R() * 4)], s: 5 + R() * 6 }));
  const patches = Array.from({ length: 22 }).map(() => ({ x: R() * W, y: groundY + 10 + R() * (H - groundY), w: 60 + R() * 120 }));
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={E.top} /><stop offset="1" stopColor={E.mid} /></linearGradient>
        <radialGradient id="sunglow"><stop offset="0" stopColor="#fff8c0" stopOpacity="1" /><stop offset=".25" stopColor="#ffe680" stopOpacity=".7" /><stop offset="1" stopColor="#ffe680" stopOpacity="0" /></radialGradient>
        <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={E.grass} /><stop offset="1" stopColor={E.grass2} /></linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fd3ff" /><stop offset="1" stopColor="#2a8fe0" /></linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="1.4" /></filter>
        <filter id="blur6"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      {E.night ? (<g>{Array.from({ length: 40 }).map((_, i) => { const r = rng(i + 3); return <circle key={i} cx={r() * W} cy={r() * horizon} r={2 + r() * 2} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />; })}
        <circle cx={W * 0.16} cy={H * 0.16} r={S * 0.28} fill="#fff7d0" /><circle cx={W * 0.16 + 26} cy={H * 0.16 - 10} r={S * 0.24} fill={E.top} opacity={0.9} /></g>)
        : (<g><circle cx={W * 0.16} cy={H * 0.15} r={S * 1.3} fill="url(#sunglow)" opacity={0.85 + 0.1 * Math.sin(t * 1.5)} /><circle cx={W * 0.16} cy={H * 0.15} r={S * 0.26} fill="#fff7b0" stroke="#ffd43b" strokeWidth={6} />
          <g stroke="#ffe680" strokeWidth={6} strokeLinecap="round" opacity={0.6} transform={`rotate(${t * 6} ${W * 0.16} ${H * 0.15})`}>{Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * 6.283; return <line key={i} x1={W * 0.16 + Math.cos(a) * S * 0.36} y1={H * 0.15 + Math.sin(a) * S * 0.36} x2={W * 0.16 + Math.cos(a) * S * 0.5} y2={H * 0.15 + Math.sin(a) * S * 0.5} />; })}</g></g>)}
      {clouds.map((c, i) => { const x = ((c.x0 + t * c.v) % (W + 500)) - 250; return (
        <g key={i} transform={`translate(${x} ${c.y}) scale(${c.s})`} opacity={E.night ? 0.25 : 0.95}>
          <g fill="#c9e3f5" filter="url(#soft)" transform="translate(0 10)"><ellipse cx={60} cy={40} rx={70} ry={26} /><ellipse cx={130} cy={44} rx={60} ry={22} /></g>
          <g fill="#fff" filter="url(#soft)"><ellipse cx={60} cy={34} rx={66} ry={26} /><ellipse cx={110} cy={20} rx={44} ry={30} /><ellipse cx={140} cy={36} rx={54} ry={24} /><ellipse cx={30} cy={40} rx={34} ry={18} /></g></g>); })}
      <path d={hills(W, horizon - 20, 90, 5, -10)} fill={E.hill1} opacity={0.75} /><path d={hills(W, horizon, 60, 9, 0)} fill={E.hill2} opacity={0.9} />
      {/* far tree line */}
      {trees.map((tr, i) => <g key={i} transform={`translate(${tr.x - 30} ${horizon - 70 * tr.s + 30}) scale(${0.22 * tr.s * 1.4})`} opacity={0.75}><Tree uid={"f" + i} t={t} kind={tr.pine ? "pine" : "round"} tone={tr.tone} /></g>)}
      {E.river && <g><path d={`M-20,${groundY - 40} Q${W * 0.4},${groundY - 70} ${W * 0.7},${groundY - 40} T${W + 20},${groundY - 30} L${W + 20},${groundY + 40} Q${W * 0.6},${groundY + 60} ${W * 0.3},${groundY + 40} T-20,${groundY + 50}Z`} fill="url(#water)" stroke="#1f6fb5" strokeWidth={4} />
        {Array.from({ length: 14 }).map((_, i) => { const r = rng(i + 40); const x = ((r() * W + t * 40 * (0.5 + r())) % (W + 100)) - 50; const y = groundY - 20 + r() * 50; return <path key={i} d={`M${x},${y} q20,-8 40,0`} stroke="#d8f4ff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.5 + 0.4 * Math.sin(t * 3 + i)} />; })}</g>}
      <rect x={-10} y={groundY - 30} width={W + 20} height={H - groundY + 40} fill="url(#gr)" opacity={E.river ? 0 : 1} />
      {!E.river && <path d={`M-20,${groundY - 18} Q${W * 0.25},${groundY - 52} ${W * 0.5},${groundY - 24} T${W + 20},${groundY - 36} L${W + 20},${groundY + 20} L-20,${groundY + 20}Z`} fill="url(#gr)" />}
      {E.river && <rect x={-10} y={groundY + 40} width={W + 20} height={H - groundY} fill="url(#gr)" />}
      {patches.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.w} ry={14} fill={E.grass2} opacity={0.22} />)}
      {bg === "park" && <path d={`M${W * 0.45},${H} Q${W * 0.5},${groundY + 60} ${W * 0.62},${groundY + 10} L${W * 0.66},${groundY + 10} Q${W * 0.62},${groundY + 70} ${W * 0.72},${H}Z`} fill="#e8c88a" opacity={0.85} />}
      {flowers.map((f, i) => <g key={i} transform={`translate(${f.x} ${f.y})`}><line x1={0} y1={0} x2={0} y2={f.s * 2.2} stroke="#3f9a3f" strokeWidth={2} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * f.s * 0.8} cy={Math.sin((a * Math.PI) / 180) * f.s * 0.8} r={f.s * 0.6} fill={f.c} />)}<circle r={f.s * 0.5} fill="#ffb300" /></g>)}
    </svg>
  );
};

export const Foreground: React.FC<{ bg: string; W: number; H: number; groundY: number; t: number }> = ({ bg, W, H, groundY, t }) => {
  const E = ENV[bg] ?? ENV.garden, R = rng(23);
  const blades = Array.from({ length: Math.ceil(W / 14) }).map((_, i) => ({ x: i * 14 + R() * 10, h: 40 + R() * 70, ph: R() * 6, c: R() < 0.5 ? E.grass2 : E.grass }));
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
      {blades.map((b, i) => { const sw = Math.sin(t * 1.6 + b.ph) * 8; return <path key={i} d={`M${b.x},${H + 4} Q${b.x + sw * 0.4},${H - b.h * 0.6} ${b.x + sw},${H - b.h} Q${b.x + sw * 0.5 + 6},${H - b.h * 0.5} ${b.x + 12},${H + 4}Z`} fill={b.c} stroke="#2d7a2f" strokeWidth={1.5} />; })}
    </svg>
  );
};
