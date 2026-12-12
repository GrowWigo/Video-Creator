import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import channel from "../config/channel.json";

export type Scene = { id: string; bg: string; chars: string[]; narration: string; caption: string; emoji: string[]; sfx: string; duration: number };
const BG: Record<string, string> = {
  garden: "linear-gradient(#8fd3ff,#b9f6ca)", park: "linear-gradient(#a0e7ff,#c8f7a0)", room: "linear-gradient(#ffe6a7,#ffd1dc)",
  night: "linear-gradient(#2c3e8f,#6a4c93)", kitchen: "linear-gradient(#fff3b0,#ffcba4)", school: "linear-gradient(#cfe8ff,#fff1a8)",
};

const SceneView: React.FC<{ s: Scene; slug: string; vertical: boolean }> = ({ s, slug, vertical }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const size = vertical ? 300 : 340;
  return (
    <AbsoluteFill style={{ background: BG[s.bg] ?? BG.garden, alignItems: "center", justifyContent: "center" }}>
      <Audio src={staticFile(`audio/${slug}/${s.id}.mp3`)} />
      <div style={{ position: "absolute", top: "10%", fontSize: 120, display: "flex", gap: 40 }}>
        {s.emoji.map((e, i) => (
          <span key={i} style={{ transform: `translateY(${Math.sin((f + i * 8) / 6) * 20}px)` }}>{e}</span>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: vertical ? "column" : "row", gap: 30, alignItems: "center" }}>
        {s.chars.map((c, i) => {
          const ch = (channel.characters as any)[c];
          const pop = spring({ frame: f - i * 6, fps, config: { damping: 8 } });
          return (
            <div key={c} style={{ textAlign: "center", transform: `scale(${pop}) translateY(${Math.abs(Math.sin((f + i * 10) / 7)) * -30}px)` }}>
              <div style={{ fontSize: size }}>{ch.emoji}</div>
              <div style={{ fontSize: 48, fontWeight: 800, color: ch.color, textShadow: "0 2px 0 #fff" }}>{ch.name}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", bottom: "8%", width: "88%", textAlign: "center", fontSize: vertical ? 84 : 76, fontWeight: 900,
        color: "#fff", WebkitTextStroke: "3px #333", opacity: interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" }) }}>
        {s.caption}
      </div>
    </AbsoluteFill>
  );
};

export const Story: React.FC<{ slug: string; scenes?: Scene[]; vertical?: boolean }> = ({ slug, scenes = [], vertical = false }) => {
  let start = 0;
  return (
    <AbsoluteFill>
      <Audio src={staticFile("music/bg.mp3")} volume={0.08} loop />
      {scenes.map((s) => {
        const d = Math.round(s.duration * 30);
        const el = <Sequence key={s.id} from={start} durationInFrames={d}><SceneView s={s} slug={slug} vertical={vertical} /></Sequence>;
        start += d;
        return el;
      })}
    </AbsoluteFill>
  );
};
