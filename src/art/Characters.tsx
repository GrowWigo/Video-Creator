import React from "react";

// Painted-2D cut-out rigs. Shared style: dark warm outline (4px), radial-gradient volume, rim light, blush cheeks, big glossy eyes.
export type Pose = { aL: number; aR: number; mood: "smile" | "happy" | "open" | "sad" | "worry" | "surprise" | "determined" | "sneeze"; talk: boolean; blink: boolean; t: number };
const OL = "#3a2418", SW = 4;

const Limb: React.FC<{ x: number; y: number; len: number; w: number; ang: number; fill: string; paw: string; sleeve?: string }> = ({ x, y, len, w, ang, fill, paw, sleeve }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`}>
    <rect x={-w / 2} y={-w / 2} width={w} height={len} rx={w / 2} fill={fill} stroke={OL} strokeWidth={SW} />
    {sleeve && <rect x={-w / 2} y={-w / 2} width={w} height={len * 0.38} rx={w / 2} fill={sleeve} stroke={OL} strokeWidth={SW} />}
    <circle cx={0} cy={len - w / 2} r={w * 0.62} fill={paw} stroke={OL} strokeWidth={SW} />
  </g>
);

const Eye: React.FC<{ cx: number; cy: number; r: number; p: Pose; iris?: string; side: number }> = ({ cx, cy, r, p, iris = "#2b1a12", side }) => {
  const happy = p.mood === "happy" || p.mood === "sneeze";
  if (p.blink || happy) return <path d={happy && !p.blink ? `M${cx - r},${cy + r * 0.2} Q${cx},${cy - r * 0.9} ${cx + r},${cy + r * 0.2}` : `M${cx - r},${cy} Q${cx},${cy + r * 0.35} ${cx + r},${cy}`} fill="none" stroke={OL} strokeWidth={5} strokeLinecap="round" />;
  const big = p.mood === "surprise" ? 1.18 : 1;
  const lookX = Math.sin(p.t * 0.9 + side) * r * 0.12;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r * big} ry={r * 1.18 * big} fill="#fff" stroke={OL} strokeWidth={SW - 1} />
      <ellipse cx={cx + lookX} cy={cy + r * 0.1} rx={r * 0.68 * big} ry={r * 0.82 * big} fill={iris} />
      <circle cx={cx + lookX} cy={cy + r * 0.12} r={r * 0.34 * big} fill="#000" />
      <circle cx={cx + lookX - r * 0.22} cy={cy - r * 0.25} r={r * 0.26} fill="#fff" />
      <circle cx={cx + lookX + r * 0.2} cy={cy + r * 0.3} r={r * 0.12} fill="#fff" />
    </g>
  );
};
const Brows: React.FC<{ xl: number; xr: number; y: number; p: Pose; col: string }> = ({ xl, xr, y, p, col }) => {
  const a = p.mood === "sad" || p.mood === "worry" ? 14 : p.mood === "determined" ? -12 : p.mood === "surprise" ? -6 : 0;
  const lift = p.mood === "surprise" ? -10 : 0;
  if (a === 0 && lift === 0) return null;
  return <g stroke={col} strokeWidth={6} strokeLinecap="round">
    <line x1={xl - 15} y1={y + lift + a * 0.6} x2={xl + 15} y2={y + lift - a * 0.6} /><line x1={xr - 15} y1={y + lift - a * 0.6} x2={xr + 15} y2={y + lift + a * 0.6} /></g>;
};
const Mouth: React.FC<{ cx: number; cy: number; w: number; p: Pose }> = ({ cx, cy, w, p }) => {
  const talkOpen = p.talk && Math.sin(p.t * 14) > -0.2;
  const m = talkOpen ? "open" : p.mood;
  if (m === "open" || m === "happy" || m === "sneeze")
    return <g><path d={`M${cx - w},${cy - 4} Q${cx},${cy + w * 1.5} ${cx + w},${cy - 4} Z`} fill="#6b1d1d" stroke={OL} strokeWidth={SW - 1} strokeLinejoin="round" />
      <ellipse cx={cx} cy={cy + w * 0.62} rx={w * 0.5} ry={w * 0.3} fill="#ff7a8a" /></g>;
  if (m === "sad" || m === "worry") return <path d={`M${cx - w * 0.7},${cy + 8} Q${cx},${cy - 10} ${cx + w * 0.7},${cy + 8}`} fill="none" stroke={OL} strokeWidth={5} strokeLinecap="round" />;
  if (m === "surprise") return <ellipse cx={cx} cy={cy + 6} rx={w * 0.4} ry={w * 0.55} fill="#6b1d1d" stroke={OL} strokeWidth={SW - 1} />;
  return <path d={`M${cx - w * 0.8},${cy - 2} Q${cx},${cy + w * 0.9} ${cx + w * 0.8},${cy - 2}`} fill="none" stroke={OL} strokeWidth={5} strokeLinecap="round" />;
};
const Blush: React.FC<{ x1: number; x2: number; y: number; r: number }> = ({ x1, x2, y, r }) => (
  <g fill="#ff6b8a" opacity={0.45}><ellipse cx={x1} cy={y} rx={r} ry={r * 0.65} /><ellipse cx={x2} cy={y} rx={r} ry={r * 0.65} /></g>
);
const Tear: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  const k = (t * 1.2) % 1;
  return <path d={`M${x},${y + k * 60} q-7,12 0,18 q7,-6 0,-18z`} fill="#7fd0ff" stroke="#2b7fb5" strokeWidth={2} opacity={1 - k * 0.7} />;
};

const Defs: React.FC<{ id: string; base: string; light: string; dark: string }> = ({ id, base, light, dark }) => (
  <defs>
    <radialGradient id={id + "b"} cx="35%" cy="30%" r="85%"><stop offset="0" stopColor={light} /><stop offset=".55" stopColor={base} /><stop offset="1" stopColor={dark} /></radialGradient>
  </defs>
);

export const Bear: React.FC<{ p: Pose; uid: string }> = ({ p, uid }) => {
  const f = `url(#${uid}b)`, bellyC = "#f6cf94";
  return (
    <g>
      <Defs id={uid} base="#b8692f" light="#d98c4a" dark="#8a4a22" />
      <ellipse cx={108} cy={388} rx={42} ry={24} fill={f} stroke={OL} strokeWidth={SW} /><ellipse cx={192} cy={388} rx={42} ry={24} fill={f} stroke={OL} strokeWidth={SW} />
      <ellipse cx={108} cy={396} rx={20} ry={10} fill="#e8a070" opacity={0.8} /><ellipse cx={192} cy={396} rx={20} ry={10} fill="#e8a070" opacity={0.8} />
      <ellipse cx={150} cy={300} rx={84} ry={90} fill={f} stroke={OL} strokeWidth={SW} />
      <ellipse cx={150} cy={318} rx={54} ry={64} fill={bellyC} />
      <Limb x={78} y={252} len={92} w={40} ang={p.aL} fill={f} paw="#9a5524" /><Limb x={222} y={252} len={92} w={40} ang={-p.aR} fill={f} paw="#9a5524" />
      <circle cx={80} cy={108} r={30} fill={f} stroke={OL} strokeWidth={SW} /><circle cx={220} cy={108} r={30} fill={f} stroke={OL} strokeWidth={SW} />
      <circle cx={80} cy={110} r={16} fill="#e8a070" /><circle cx={220} cy={110} r={16} fill="#e8a070" />
      <ellipse cx={150} cy={168} rx={86} ry={76} fill={f} stroke={OL} strokeWidth={SW} />
      <ellipse cx={150} cy={198} rx={44} ry={34} fill={bellyC} stroke={OL} strokeWidth={SW - 1} />
      <Eye cx={116} cy={150} r={16} p={p} side={0} /><Eye cx={184} cy={150} r={16} p={p} side={1} />
      <Brows xl={116} xr={184} y={118} p={p} col={OL} />
      <ellipse cx={150} cy={178} rx={16} ry={11} fill="#3a2418" /><ellipse cx={145} cy={174} rx={5} ry={3} fill="#fff" opacity={0.7} />
      <Mouth cx={150} cy={198} w={22} p={p} />
      <Blush x1={88} x2={212} y={186} r={15} />
      {(p.mood === "sad") && <><Tear x={100} y={170} t={p.t} /><Tear x={200} y={170} t={p.t + 0.5} /></>}
    </g>
  );
};

export const Bunny: React.FC<{ p: Pose; uid: string }> = ({ p, uid }) => {
  const f = `url(#${uid}b)`, earSw = Math.sin(p.t * 2.3) * 4 + (p.mood === "sad" ? 22 : p.mood === "surprise" ? -8 : 0);
  return (
    <g>
      <Defs id={uid} base="#f4f4f6" light="#ffffff" dark="#c9cdd8" />
      <ellipse cx={232} cy={352} rx={24} ry={22} fill="#fff" stroke={OL} strokeWidth={SW} />
      <ellipse cx={108} cy={396} rx={44} ry={16} fill={f} stroke={OL} strokeWidth={SW} /><ellipse cx={192} cy={396} rx={44} ry={16} fill={f} stroke={OL} strokeWidth={SW} />
      <ellipse cx={150} cy={308} rx={66} ry={84} fill={f} stroke={OL} strokeWidth={SW} />
      <ellipse cx={150} cy={326} rx={40} ry={56} fill="#ffe9f0" />
      <Limb x={96} y={262} len={72} w={32} ang={p.aL} fill={f} paw="#fff" /><Limb x={204} y={262} len={72} w={32} ang={-p.aR} fill={f} paw="#fff" />
      <g transform={`rotate(${-8 - earSw} 120 130)`}><ellipse cx={116} cy={62} rx={26} ry={84} fill={f} stroke={OL} strokeWidth={SW} /><ellipse cx={116} cy={68} rx={12} ry={60} fill="#ffb3c7" /></g>
      <g transform={`rotate(${8 + earSw * 0.8} 180 130)`}><ellipse cx={184} cy={62} rx={26} ry={84} fill={f} stroke={OL} strokeWidth={SW} /><ellipse cx={184} cy={68} rx={12} ry={60} fill="#ffb3c7" /></g>
      <ellipse cx={150} cy={190} rx={76} ry={66} fill={f} stroke={OL} strokeWidth={SW} />
      <Eye cx={114} cy={176} r={18} p={p} iris="#3b6bd6" side={0} /><Eye cx={186} cy={176} r={18} p={p} iris="#3b6bd6" side={1} />
      <Brows xl={114} xr={186} y={142} p={p} col="#555" />
      <path d="M140,204 L160,204 L150,216 Z" fill="#ff7a9a" stroke={OL} strokeWidth={3} strokeLinejoin="round" />
      <Mouth cx={150} cy={222} w={18} p={p} />
      <rect x={144} y={230} width={12} height={13} rx={3} fill="#fff" stroke={OL} strokeWidth={3} opacity={p.mood === "sad" ? 0 : 1} />
      <g stroke="#777" strokeWidth={2} strokeLinecap="round"><path d="M96,214 l-34,-6 M96,222 l-34,6 M204,214 l34,-6 M204,222 l34,6" /></g>
      <Blush x1={84} x2={216} y={210} r={15} />
      {(p.mood === "sad") && <><Tear x={106} y={198} t={p.t} /><Tear x={194} y={198} t={p.t + 0.5} /></>}
    </g>
  );
};

export const Baby: React.FC<{ p: Pose; uid: string }> = ({ p, uid }) => {
  const f = `url(#${uid}b)`, blue = "#3d9bf0";
  return (
    <g>
      <Defs id={uid} base="#ffd2ae" light="#ffe6cf" dark="#eaa57c" />
      <ellipse cx={122} cy={396} rx={30} ry={16} fill={f} stroke={OL} strokeWidth={SW} /><ellipse cx={178} cy={396} rx={30} ry={16} fill={f} stroke={OL} strokeWidth={SW} />
      <rect x={106} y={350} width={32} height={44} rx={14} fill={f} stroke={OL} strokeWidth={SW} /><rect x={162} y={350} width={32} height={44} rx={14} fill={f} stroke={OL} strokeWidth={SW} />
      <ellipse cx={150} cy={318} rx={62} ry={64} fill={blue} stroke={OL} strokeWidth={SW} />
      <path d="M118,300 l9,-18 l9,18 l-18,-12 h18 z" fill="#ffe14d" stroke={OL} strokeWidth={2} transform="translate(22 14)" />
      <Limb x={96} y={282} len={62} w={30} ang={p.aL} fill={f} paw="#ffd2ae" sleeve={blue} /><Limb x={204} y={282} len={62} w={30} ang={-p.aR} fill={f} paw="#ffd2ae" sleeve={blue} />
      <circle cx={74} cy={196} r={16} fill={f} stroke={OL} strokeWidth={SW} /><circle cx={226} cy={196} r={16} fill={f} stroke={OL} strokeWidth={SW} />
      <circle cx={150} cy={188} r={80} fill={f} stroke={OL} strokeWidth={SW} />
      <path d="M72,172 Q80,98 150,102 Q220,98 228,172 Q200,132 150,138 Q100,132 72,172 Z" fill="#5a3520" stroke={OL} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M150,104 q-8,-34 18,-34 q10,14 -6,26" fill="#5a3520" stroke={OL} strokeWidth={SW} strokeLinejoin="round" />
      <g transform="translate(188 108)"><path d="M0,0 l-26,-16 l0,32 z M0,0 l26,-16 l0,32 z" fill="#ff5fa2" stroke={OL} strokeWidth={3} strokeLinejoin="round" /><circle r={7} fill="#ff9cc8" stroke={OL} strokeWidth={3} /></g>
      <Eye cx={120} cy={186} r={17} p={p} iris="#3a2418" side={0} /><Eye cx={180} cy={186} r={17} p={p} iris="#3a2418" side={1} />
      <Brows xl={120} xr={180} y={156} p={p} col="#5a3520" />
      <ellipse cx={150} cy={208} rx={6} ry={4} fill="#eaa57c" />
      <Mouth cx={150} cy={228} w={16} p={p} />
      <Blush x1={94} x2={206} y={216} r={15} />
      {(p.mood === "sad") && <><Tear x={110} y={206} t={p.t} /><Tear x={190} y={206} t={p.t + 0.5} /></>}
    </g>
  );
};

export const CHAR: Record<string, React.FC<{ p: Pose; uid: string }>> = { chintu: Bear, bunny: Bunny, baby: Baby };
