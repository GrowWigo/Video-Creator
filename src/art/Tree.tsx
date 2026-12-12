import React from "react";
import { rng } from "./rng";
const OL = "#2f2a14";
/** Painted tree, viewBox 300x400, trunk base at y=395. kind: "round" | "pine" */
export const Tree: React.FC<{ uid: string; t: number; kind?: string; tone?: number }> = ({ uid, t, kind = "round", tone = 0 }) => {
  const sway = Math.sin(t * 1.3 + tone) * 1.2;
  if (kind === "pine") return (
    <g transform={`rotate(${sway * 0.6} 150 395)`}>
      <defs><linearGradient id={uid + "p"} x1="0" x2="1"><stop offset="0" stopColor="#3f9a4d" /><stop offset="1" stopColor="#1f6a3a" /></linearGradient></defs>
      <rect x={136} y={330} width={28} height={66} fill="#6b4423" stroke={OL} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M150,${20 + i * 62} L${150 + 60 + i * 26},${120 + i * 62} L${150 - 60 - i * 26},${120 + i * 62}Z`} fill={`url(#${uid}p)`} stroke={OL} strokeWidth={3} strokeLinejoin="round" />)}
      {[0, 1, 2, 3].map((i) => <path key={"h" + i} d={`M150,${28 + i * 62} L${150 - 40 - i * 18},${112 + i * 62}`} stroke="#7fd06a" strokeWidth={5} opacity={0.5} strokeLinecap="round" />)}
    </g>);
  const R = rng(7 + Math.round(tone * 10));
  const blobs = [[150, 120, 100], [78, 170, 72], [224, 170, 72], [150, 200, 86], [100, 90, 60], [206, 94, 60]];
  return (
    <g transform={`rotate(${sway * 0.5} 150 395)`}>
      <defs>
        <radialGradient id={uid + "c"} cx="35%" cy="28%" r="85%"><stop offset="0" stopColor="#9be05c" /><stop offset=".5" stopColor="#4fb84a" /><stop offset="1" stopColor="#2a7f3b" /></radialGradient>
        <linearGradient id={uid + "t"} x1="0" x2="1"><stop offset="0" stopColor="#a56a3a" /><stop offset=".5" stopColor="#8a5530" /><stop offset="1" stopColor="#5c3820" /></linearGradient>
      </defs>
      <path d="M118,396 C130,330 132,280 126,230 L176,230 C170,290 176,340 190,396Z" fill={`url(#${uid}t)`} stroke={OL} strokeWidth={4} strokeLinejoin="round" />
      <path d="M150,300 C120,280 100,250 84,232 M156,280 C180,262 206,248 226,226" stroke="#5c3820" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M140,396 q-10,-30 -6,-60 M160,380 q10,-20 6,-50" stroke="#5c3820" strokeWidth={3} fill="none" opacity={0.6} />
      <ellipse cx={150} cy={398} rx={60} ry={8} fill="rgba(0,0,0,.2)" />
      {blobs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={`url(#${uid}c)`} stroke={OL} strokeWidth={4} />)}
      {blobs.map(([x, y, r], i) => <circle key={"o" + i} cx={x} cy={y} r={r - 2} fill={`url(#${uid}c)`} />)}
      {Array.from({ length: 16 }).map((_, i) => { const a = R() * 6.28, d = R() * 90, x = 150 + Math.cos(a) * d, y = 140 + Math.sin(a) * d * 0.7; return <ellipse key={i} cx={x - 14} cy={y - 14} rx={14} ry={7} fill="#c4f27a" opacity={0.55} transform={`rotate(-30 ${x} ${y})`} />; })}
    </g>);
};
