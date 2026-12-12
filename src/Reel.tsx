import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, SANS, SERIF} from './theme';

export const FPS = 30;
export type Scene =
  | {type: 'hook'; lines: string[]; hl?: number[]; dur: number; audio?: string}
  | {type: 'point'; num: number; title: string; body: string; dur: number; audio?: string}
  | {type: 'cards'; title: string; cards: string[]; dur: number; audio?: string}
  | {type: 'cta'; title: string; sub: string; handle: string; dur: number; audio?: string};
export type Cap = {cap?: string};
export type ReelProps = {topic: string; music?: string; scenes: Scene[]};
export const totalFrames = (p: ReelProps) => Math.round(p.scenes.reduce((a, s) => a + s.dur, 0) * FPS);

const useIn = (delay = 0, damping = 14) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, stiffness: 120, mass: 0.7}});
};

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const x = Math.sin(f / 50) * 120, y = Math.cos(f / 60) * 160;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', left: 100 + x, top: 200 + y,
        background: `radial-gradient(circle, ${C.yellow}55, transparent 65%)`, filter: 'blur(40px)'}} />
      <div style={{position: 'absolute', width: 700, height: 700, borderRadius: '50%', right: -150 - x, bottom: 100 - y,
        background: `radial-gradient(circle, ${C.gold}40, transparent 65%)`, filter: 'blur(40px)'}} />
      <AbsoluteFill style={{backgroundImage: `linear-gradient(${C.white}08 1px, transparent 1px), linear-gradient(90deg, ${C.white}08 1px, transparent 1px)`, backgroundSize: '90px 90px'}} />
    </AbsoluteFill>
  );
};

const Word: React.FC<{t: string; i: number; hl?: boolean; size: number}> = ({t, i, hl, size}) => {
  const p = useIn(i * 5);
  return (
    <div style={{overflow: 'hidden', lineHeight: 1.05}}>
      <div style={{transform: `translateY(${(1 - p) * 110}%) rotate(${(1 - p) * 4}deg)`, opacity: p,
        fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: -4, textTransform: 'uppercase',
        color: hl ? C.bg : C.white, background: hl ? C.yellow : 'transparent', padding: hl ? '0 28px' : 0, borderRadius: 18, display: 'inline-block'}}>{t}</div>
    </div>
  );
};

const Hook: React.FC<Extract<Scene, {type: 'hook'}>> = ({lines, hl = []}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'flex-start', padding: '0 70px', gap: 14}}>
    {lines.map((l, i) => <Word key={i} t={l} i={i} hl={hl.includes(i)} size={110} />)}
  </AbsoluteFill>
);

const Point: React.FC<Extract<Scene, {type: 'point'}>> = ({num, title, body}) => {
  const p = useIn(0), p2 = useIn(10), f = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 70px'}}>
      <div style={{fontFamily: SERIF, fontSize: 520, fontWeight: 900, color: C.yellow, opacity: 0.18 * p, position: 'absolute', right: 20, top: 180, lineHeight: 1}}>{num}</div>
      <div style={{transform: `scale(${0.8 + 0.2 * p}) rotate(${(1 - p) * -6}deg)`, opacity: p, background: C.yellow, color: C.bg, fontFamily: SANS, fontWeight: 900, fontSize: 56, width: 120, height: 120, borderRadius: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 40}}>{num}</div>
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 112, lineHeight: 1.02, color: C.white, textTransform: 'uppercase', letterSpacing: -3, transform: `translateY(${(1 - p) * 60}px)`, opacity: p}}>{title}</div>
      <div style={{fontFamily: SANS, fontSize: 52, lineHeight: 1.3, color: C.mute, marginTop: 40, opacity: p2, transform: `translateY(${(1 - p2) * 40}px)`}}>{body}</div>
      <div style={{height: 8, background: C.yellow, marginTop: 50, width: `${interpolate(f, [8, 40], [0, 100], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})}%`, borderRadius: 4}} />
    </AbsoluteFill>
  );
};

// 3D tilted floating cards (like the Noteform sample)
const Cards: React.FC<Extract<Scene, {type: 'cards'}>> = ({title, cards}) => {
  const f = useCurrentFrame();
  const tp = useIn(0);
  return (
    <AbsoluteFill style={{perspective: 1600}}>
      <div style={{position: 'absolute', top: 150, left: 70, right: 70, fontFamily: SANS, fontWeight: 900, fontSize: 92, color: C.white, textTransform: 'uppercase', letterSpacing: -3, lineHeight: 1.05, opacity: tp, transform: `translateY(${(1 - tp) * 50}px)`}}>{title}</div>
      <div style={{position: 'absolute', inset: 0, top: 480, transformStyle: 'preserve-3d', transform: `rotateX(48deg) rotateZ(${-24 + f * 0.12}deg) translateY(${-f * 1.2}px)`}}>
        {cards.map((c, i) => {
          const p = useIn(6 + i * 8, 16);
          const dark = i % 2 === 0;
          return (
            <div key={i} style={{position: 'absolute', left: 120, top: 120 + i * 330, width: 760, height: 280, borderRadius: 36, padding: 44,
              background: dark ? '#1b1b1b' : C.yellow, color: dark ? C.white : C.bg, border: dark ? `2px solid ${C.yellow}66` : 'none',
              boxShadow: `0 40px 80px #000a, 0 0 60px ${C.yellow}33`, fontFamily: SANS, fontWeight: 800, fontSize: 56, lineHeight: 1.15,
              transform: `translateZ(${(1 - p) * 400}px) translateX(${(1 - p) * 300}px)`, opacity: p}}>
              <div style={{fontSize: 28, opacity: 0.6, marginBottom: 16, letterSpacing: 4}}>0{i + 1}</div>{c}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC<Extract<Scene, {type: 'cta'}>> = ({title, sub, handle}) => {
  const p = useIn(0), p2 = useIn(12), f = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '0 70px', textAlign: 'center'}}>
      <Img src={staticFile('brand/symbol.png')} style={{width: 420, transform: `scale(${p}) rotate(${(1 - p) * 90 + Math.sin(f / 20) * 3}deg)`, filter: `drop-shadow(0 0 70px ${C.yellow}99)`}} />
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 96, color: C.white, textTransform: 'uppercase', letterSpacing: -3, lineHeight: 1.05, marginTop: 50, opacity: p2, transform: `translateY(${(1 - p2) * 40}px)`}}>{title}</div>
      <div style={{fontFamily: SANS, fontSize: 48, color: C.mute, marginTop: 24, opacity: p2}}>{sub}</div>
      <div style={{marginTop: 50, background: C.yellow, color: C.bg, fontFamily: SANS, fontWeight: 900, fontSize: 56, padding: '22px 54px', borderRadius: 100, opacity: p2, transform: `scale(${0.9 + 0.1 * p2})`}}>{handle}</div>
      <div style={{fontFamily: SERIF, fontWeight: 900, fontSize: 56, color: C.white, letterSpacing: 8, marginTop: 60, opacity: p2}}>GROWWIGO</div>
    </AbsoluteFill>
  );
};

const Caption: React.FC<{text: string; dur: number}> = ({text, dur}) => {
  const f = useCurrentFrame();
  const w = text.split(' ');
  const idx = Math.min(w.length - 1, Math.floor((f / (dur - 8)) * w.length));
  return (
    <div style={{position: 'absolute', left: 60, right: 60, bottom: 290, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 60, lineHeight: 1.25}}>
      {w.map((x, i) => (
        <span key={i} style={{display: 'inline-block', margin: '0 8px', padding: '2px 12px', borderRadius: 12, color: i === idx ? C.bg : C.white, background: i === idx ? C.yellow : '#000000AA'}}>{x}</span>
      ))}
    </div>
  );
};

const Progress: React.FC<{total: number}> = ({total}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / total) * 100}%`, background: C.yellow}} />;
};

const Watermark: React.FC = () => (
  <Img src={staticFile('brand/logo-white.png')} style={{position: 'absolute', left: 70, bottom: 150, height: 90, opacity: 0.9}} />
);

export const Reel: React.FC<ReelProps> = (props) => {
  let at = 0;
  const total = totalFrames(props);
  return (
    <AbsoluteFill>
      <Bg />
      {props.music && <Audio src={staticFile(props.music)} volume={0.12} />}
      {props.scenes.map((s, i) => {
        const from = at, d = Math.round(s.dur * FPS);
        at += d;
        const cap = (s as any).cap as string | undefined;
        return (
          <Sequence key={i} from={from} durationInFrames={d}>
            {cap && <Caption text={cap} dur={d} />}
            {s.audio && <Audio src={staticFile(s.audio)} />}
            {s.type === 'hook' && <Hook {...s} />}
            {s.type === 'point' && <Point {...s} />}
            {s.type === 'cards' && <Cards {...s} />}
            {s.type === 'cta' && <Cta {...s} />}
          </Sequence>
        );
      })}
      <Watermark />
      <Progress total={total} />
    </AbsoluteFill>
  );
};
