import React from "react";
const OL = "#3a2418", W = 4;
type P = { uid: string; c?: string; t: number };
const G: React.FC<{ id: string; a: string; b: string }> = ({ id, a, b }) => <defs><radialGradient id={id} cx="35%" cy="30%" r="80%"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></radialGradient></defs>;

export const COL: Record<string, [string, string]> = { red: ["#ff7a6b", "#d42a2a"], yellow: ["#fff08a", "#f2b705"], blue: ["#8fd0ff", "#2a79d6"] };
export const Balloon: React.FC<P> = ({ uid, c = "red" }) => { const [a, b] = COL[c] ?? COL.red; return (
  <g><G id={uid} a={a} b={b} /><path d="M50,90 C40,100 60,104 50,114 C44,122 52,128 50,134" fill="none" stroke="#8a6a50" strokeWidth={2.5} />
  <path d="M50,-2 C86,-2 102,26 93,52 C86,72 64,84 50,84 C36,84 14,72 7,52 C-2,26 14,-2 50,-2Z" fill={`url(#${uid})`} stroke={OL} strokeWidth={W} strokeLinejoin="round" />
  <path d="M44,86 l6,-8 l6,8z" fill={b} stroke={OL} strokeWidth={3} /><ellipse cx={30} cy={20} rx={7} ry={13} fill="#fff" opacity={0.6} transform="rotate(25 30 20)" /></g>); };
export const Gift: React.FC<P> = ({ uid }) => (
  <g><G id={uid} a="#ff9ec7" b="#e0488f" /><rect x={12} y={44} width={76} height={50} rx={6} fill={`url(#${uid})`} stroke={OL} strokeWidth={W} /><rect x={8} y={34} width={84} height={18} rx={5} fill="#ff6fae" stroke={OL} strokeWidth={W} />
  <rect x={44} y={34} width={12} height={60} fill="#ffe14d" stroke={OL} strokeWidth={3} /><path d="M50,34 C30,6 14,22 34,34 M50,34 C70,6 86,22 66,34" fill="#ffe14d" stroke={OL} strokeWidth={3} /></g>);
export const Teddy: React.FC<P> = ({ uid }) => (
  <g><G id={uid} a="#d9955a" b="#a96630" /><circle cx={26} cy={26} r={11} fill={`url(#${uid})`} stroke={OL} strokeWidth={W - 1} /><circle cx={74} cy={26} r={11} fill={`url(#${uid})`} stroke={OL} strokeWidth={W - 1} />
  <ellipse cx={50} cy={74} rx={26} ry={24} fill={`url(#${uid})`} stroke={OL} strokeWidth={W} /><circle cx={50} cy={40} r={25} fill={`url(#${uid})`} stroke={OL} strokeWidth={W} /><ellipse cx={50} cy={48} rx={11} ry={8} fill="#f6cf94" />
  <circle cx={41} cy={36} r={3.5} fill={OL} /><circle cx={59} cy={36} r={3.5} fill={OL} /><ellipse cx={50} cy={45} rx={4} ry={3} fill={OL} /><path d="M38,62 l24,0 l-4,8 l-16,0z" fill="#ffd34d" stroke={OL} strokeWidth={2} /></g>);
export const IceCream: React.FC<P> = ({ uid }) => (
  <g><G id={uid} a="#fff0f5" b="#ff8fb8" /><path d="M30,56 L50,118 L70,56Z" fill="#e8b062" stroke={OL} strokeWidth={W} strokeLinejoin="round" /><path d="M36,66 l28,0 M41,82 l18,0" stroke="#b9822f" strokeWidth={3} />
  <circle cx={50} cy={44} r={24} fill={`url(#${uid})`} stroke={OL} strokeWidth={W} /><circle cx={50} cy={26} r={15} fill="#ffd1e3" stroke={OL} strokeWidth={W} /><circle cx={50} cy={10} r={7} fill="#ff3b5c" stroke={OL} strokeWidth={3} /></g>);
export const Apple: React.FC<P> = ({ uid }) => (
  <g><G id={uid} a="#ff7a6b" b="#c91f2e" /><path d="M50,28 C20,10 0,50 22,84 C34,100 44,92 50,94 C56,92 66,100 78,84 C100,50 80,10 50,28Z" fill={`url(#${uid})`} stroke={OL} strokeWidth={W} strokeLinejoin="round" /><path d="M50,28 q2,-14 12,-18" stroke="#6b4423" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M54,18 q16,-12 26,0 q-14,10 -26,0z" fill="#58b947" stroke={OL} strokeWidth={3} /></g>);
export const Cookie: React.FC<P> = ({ uid }) => (
  <g><G id={uid} a="#f1c27a" b="#c98a3d" /><circle cx={50} cy={60} r={36} fill={`url(#${uid})`} stroke={OL} strokeWidth={W} />{[[36,48],[60,42],[52,70],[32,72],[68,66]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={6} ry={5} fill="#5a3320" />)}</g>);
export const Choco: React.FC<P> = ({ uid }) => (
  <g><G id={uid} a="#8a5a3c" b="#4a2a18" /><rect x={20} y={30} width={60} height={64} rx={6} fill={`url(#${uid})`} stroke={OL} strokeWidth={W} />{[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={r + "" + c} x={26 + c * 25} y={36 + r * 19} width={21} height={15} rx={3} fill="#a06a45" opacity={0.7} />))}<path d="M14,30 L86,30 L80,22 L20,22Z" fill="#ff7aa8" stroke={OL} strokeWidth={3} /></g>);
export const Butterfly: React.FC<P> = ({ uid, t }) => { const fl = Math.abs(Math.sin(t * 14)); return (
  <g><G id={uid} a="#ffd1f0" b="#c86bff" /><g transform={`translate(50 50) scale(${0.35 + 0.65 * fl} 1)`}><path d="M0,0 C-50,-50 -60,10 -8,12 C-40,40 -10,58 0,16Z M0,0 C50,-50 60,10 8,12 C40,40 10,58 0,16Z" fill={`url(#${uid})`} stroke={OL} strokeWidth={W - 1} strokeLinejoin="round" /></g>
  <rect x={46} y={30} width={8} height={44} rx={4} fill="#4a2a5a" stroke={OL} strokeWidth={2} /><path d="M48,32 q-8,-14 -14,-12 M52,32 q8,-14 14,-12" stroke={OL} strokeWidth={2.5} fill="none" /></g>); };
export const Bulb: React.FC<P> = ({ uid, t }) => (
  <g><G id={uid} a="#fffbd0" b="#ffd43b" /><g stroke="#ffcc33" strokeWidth={4} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 6)}><path d="M50,-10 v-10 M14,2 l-8,-8 M86,2 l8,-8 M2,40 h-12 M98,40 h12" /></g>
  <path d="M50,5 C10,5 10,60 34,76 L34,88 L66,88 L66,76 C90,60 90,5 50,5Z" fill={`url(#${uid})`} stroke={OL} strokeWidth={W} strokeLinejoin="round" /><rect x={34} y={88} width={32} height={14} rx={4} fill="#9aa3b5" stroke={OL} strokeWidth={3} /></g>);
export const Star: React.FC<P> = ({ uid, t }) => (
  <g transform={`rotate(${Math.sin(t * 3) * 10} 50 50)`}><G id={uid} a="#fff6a0" b="#ffb300" /><path d="M50,6 L62,38 L96,40 L69,61 L79,94 L50,75 L21,94 L31,61 L4,40 L38,38Z" fill={`url(#${uid})`} stroke={OL} strokeWidth={W} strokeLinejoin="round" /></g>);
export const Swing: React.FC<P> = ({ uid }) => (
  <g><path d="M8,120 L30,10 L52,120 M92,120 L70,10 L48,120" fill="none" stroke="#8a5a2c" strokeWidth={8} strokeLinecap="round" /><path d="M20,10 H80" stroke="#6b4423" strokeWidth={9} strokeLinecap="round" />
  <path d="M38,12 V90 M62,12 V90" stroke="#555" strokeWidth={3} /><rect x={32} y={88} width={36} height={8} rx={3} fill="#ff6b3d" stroke={OL} strokeWidth={3} /></g>);
export const Magnifier: React.FC<P> = ({ uid }) => (
  <g><circle cx={42} cy={42} r={28} fill="#cfefff" fillOpacity={0.5} stroke="#8a5a2c" strokeWidth={8} /><path d="M64,64 L92,94" stroke="#6b4423" strokeWidth={10} strokeLinecap="round" /><path d="M28,32 q8,-10 20,-8" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>);
export const QMark: React.FC<P> = ({ uid, t }) => (
  <g><text x={50} y={86} textAnchor="middle" fontSize={96} fontWeight={900} fill="#ff7a00" stroke={OL} strokeWidth={5} paintOrder="stroke" fontFamily="FreeSans,sans-serif">?</text></g>);

export const Log: React.FC<P> = ({ uid }) => (
  <g><defs><linearGradient id={uid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9854f" /><stop offset=".5" stopColor="#8a5a2c" /><stop offset="1" stopColor="#5c3a1c" /></linearGradient></defs>
  <rect x={14} y={8} width={172} height={34} rx={14} fill={`url(#${uid})`} stroke={OL} strokeWidth={W} />
  <path d="M40,16 q20,6 40,0 M100,30 q20,6 44,0 M60,36 q12,3 24,0" stroke="#4a2c14" strokeWidth={3} fill="none" strokeLinecap="round" />
  <ellipse cx={186} cy={25} rx={9} ry={17} fill="#e8c08a" stroke={OL} strokeWidth={W} /><ellipse cx={186} cy={25} rx={4} ry={9} fill="none" stroke="#a9763f" strokeWidth={2} />
  <ellipse cx={14} cy={25} rx={9} ry={17} fill="#e8c08a" stroke={OL} strokeWidth={W} /></g>);

export const ITEM: Record<string, React.FC<P>> = {
  "🎈": Balloon, "🎁": Gift, "🧸": Teddy, "🍦": IceCream, "🍎": Apple, "🍪": Cookie, "🍫": Choco, "🦋": Butterfly, "💡": Bulb, "👆": Star, "🎠": Swing, "🔍": Magnifier, "❓": QMark, "🪵": Log,
};
// item art box: [width, height] of the 100x? viewBox so we can place feet at bottom
export const ITEM_BOX: Record<string, [number, number, number]> = { "🎈": [100, 140, -6], "🧸": [100, 100, 0], "🪵": [200, 50, 0], "🎠": [100, 124, 0], "💡": [100, 104, -22] }; // [w,h,minY]
