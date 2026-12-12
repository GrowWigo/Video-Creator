import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, SANS, SERIF, T, DARKT, LIGHTT} from './theme';
import {Star} from '@remotion/shapes';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {flip} from '@remotion/transitions/flip';
import {fade} from '@remotion/transitions/fade';
import {OffthreadVideo} from 'remotion';
import {Floaters, Logo3D} from './three';
import {Ctx} from './styles/kit';
import {swiss} from './styles/swiss';
import {spotlight} from './styles/spotlight';
import {uistory} from './styles/uistory';
const STYLES: any = {swiss, spotlight, uistory};

export const FPS = 30;
export type Scene =
  | {type: 'hook'; lines: string[]; hl?: number[]; dur: number; audio?: string}
  | {type: 'point'; num: number; title: string; body: string; dur: number; audio?: string}
  | {type: 'cards'; title: string; cards: string[]; dur: number; audio?: string}
  | MediaScene
  | {type: 'comment'; keyword: string; title: string; handle: string; dur: number; audio?: string}
  | {type: 'cta'; title: string; sub: string; handle: string; dur: number; audio?: string};
export type Cap = {cap?: string};
export type MediaScene = {type: 'media'; src: string; startFrom?: number; ratio?: number; title: string; source: string; dur: number; audio?: string};
export const TR = 12;
export type ReelProps = {style?: string; tag?: string; theme?: 'dark' | 'light'; topic: string; music?: string; scenes: Scene[]};
export const totalFrames = (p: ReelProps) => Math.round(p.scenes.reduce((a, s) => a + s.dur, 0) * FPS) - (p.scenes.length - 1) * TR;

const useIn = (delay = 0, damping = 14) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, stiffness: 120, mass: 0.7}});
};

const LightBg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#F0F0ED'}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#00000026 2px, transparent 2px)', backgroundSize: '54px 54px'}} />
      <div style={{position: 'absolute', width: 1000, height: 1000, borderRadius: '50%', right: -400, top: 700, background: `radial-gradient(circle, ${C.yellow}55, transparent 65%)`}} />
      <div style={{position: 'absolute', left: -90, top: 70, transform: `rotate(${f * 0.6}deg)`}}><Star points={12} innerRadius={95} outerRadius={175} fill={C.yellow} cornerRadius={14} /></div>
    </AbsoluteFill>
  );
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
      <div style={{transform: `translateY(${(1 - p) * 110}%) rotate(${(1 - p) * 4}deg) scale(${1 + (1 - p) * 0.15})`, opacity: p, filter: `blur(${(1 - p) * 14}px)`, textShadow: hl ? 'none' : `0 0 40px ${C.yellow}44`,
        fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: -4, textTransform: 'uppercase',
        color: hl ? C.bg : T.fg, background: hl ? C.yellow : 'transparent', padding: hl ? '0 28px' : 0, borderRadius: 18, display: 'inline-block'}}>{t}</div>
    </div>
  );
};

const Hook: React.FC<Extract<Scene, {type: 'hook'}>> = ({lines, hl = []}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'flex-start', padding: '0 70px', gap: 14}}>
    <div style={{position: 'absolute', top: 120, right: 0}}><Logo3D size={560} /></div>
    {lines.map((l, i) => <Word key={i} t={l} i={i} hl={hl.includes(i)} size={100} />)}
  </AbsoluteFill>
);

const Point: React.FC<Extract<Scene, {type: 'point'}>> = ({num, title, body}) => {
  const p = useIn(0), p2 = useIn(10), f = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 70px'}}>
      <div style={{fontFamily: SERIF, fontSize: 520, fontWeight: 900, color: C.yellow, opacity: 0.18 * p, position: 'absolute', right: 20, top: 180, lineHeight: 1}}>{num}</div>
      <div style={{transform: `scale(${0.8 + 0.2 * p}) rotate(${(1 - p) * -6}deg)`, opacity: p, background: C.yellow, color: C.bg, fontFamily: SANS, fontWeight: 900, fontSize: 56, width: 120, height: 120, borderRadius: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 40}}>{num}</div>
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 112, lineHeight: 1.02, color: T.fg, textTransform: 'uppercase', letterSpacing: -3, transform: `translateY(${(1 - p) * 60}px)`, opacity: p}}>{title}</div>
      <div style={{fontFamily: SANS, fontSize: 52, lineHeight: 1.3, color: T.mute, marginTop: 40, opacity: p2, transform: `translateY(${(1 - p2) * 40}px)`}}>{body}</div>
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
      <div style={{position: 'absolute', top: 150, left: 70, right: 70, fontFamily: SANS, fontWeight: 900, fontSize: 92, color: T.fg, textTransform: 'uppercase', letterSpacing: -3, lineHeight: 1.05, opacity: tp, transform: `translateY(${(1 - tp) * 50}px)`}}>{title}</div>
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

const Media: React.FC<MediaScene> = ({src, startFrom = 0, ratio = 16 / 9, title, source}) => {
  const f = useCurrentFrame();
  const p = useIn(0, 18), p2 = useIn(14);
  const W = 960, H = Math.round(W / ratio);
  return (
    <AbsoluteFill style={{perspective: 1800, alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 150, left: 70, right: 70, fontFamily: SANS, fontWeight: 900, fontSize: 84, lineHeight: 1.05, color: T.fg, textTransform: 'uppercase', letterSpacing: -3, opacity: p2, transform: `translateY(${(1 - p2) * 40}px)`}}>{title}</div>
      <div style={{position: 'absolute', top: 560, width: W, height: H, borderRadius: 36, overflow: 'hidden', border: `3px solid ${C.yellow}`,
        boxShadow: `0 60px 120px #000c, 0 0 90px ${C.yellow}44`, transformStyle: 'preserve-3d',
        transform: `translateZ(${(1 - p) * -600}px) rotateY(${(1 - p) * 35 + Math.sin(f / 45) * 6 - 6}deg) rotateX(${8 + Math.cos(f / 55) * 3}deg) scale(${1 + f * 0.0006})`, opacity: p}}>
        <OffthreadVideo src={staticFile(src)} startFrom={startFrom * FPS} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${(f * 3) % 260 - 60}%, #ffffff22 ${(f * 3) % 260 - 50}%, transparent ${(f * 3) % 260 - 40}%)`}} />
      </div>
      <div style={{position: 'absolute', top: 560 + H + 60, background: '#000000AA', border: `2px solid ${C.yellow}66`, color: C.yellow, fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: '14px 34px', borderRadius: 100, opacity: p2}}>● Official demo · {source}</div>
    </AbsoluteFill>
  );
};

const CommentCta: React.FC<Extract<Scene, {type: 'comment'}>> = ({keyword, title, handle}) => {
  const p = useIn(0, 12), p2 = useIn(14, 10), f = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '0 70px', textAlign: 'center'}}>
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 92, color: T.fg, textTransform: 'uppercase', letterSpacing: -3, lineHeight: 1.05, opacity: p, transform: `translateY(${(1 - p) * 50}px)`}}>{title}</div>
      <div style={{marginTop: 60, display: 'flex', alignItems: 'center', gap: 24, background: '#1b1b1b', border: `3px solid ${C.yellow}`, borderRadius: 100, padding: '30px 50px', transform: `scale(${0.6 + 0.4 * p2 + Math.sin(f / 6) * 0.015}) rotate(${(1 - p2) * -8}deg)`, opacity: p2, boxShadow: `0 0 80px ${C.yellow}55`}}>
        <div style={{width: 70, height: 70, borderRadius: 35, background: C.yellow}} />
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 60, color: C.white}}>Comment: <span style={{background: C.yellow, color: C.bg, padding: '0 20px', borderRadius: 14}}>{keyword}</span></div>
      </div>
      <div style={{marginTop: 70, fontFamily: SANS, fontWeight: 900, fontSize: 52, color: C.bg, background: C.yellow, padding: '20px 54px', borderRadius: 100, opacity: p2}}>Follow {handle}</div>
    </AbsoluteFill>
  );
};

const Cta: React.FC<Extract<Scene, {type: 'cta'}>> = ({title, sub, handle}) => {
  const p = useIn(0), p2 = useIn(12), f = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '0 70px', textAlign: 'center'}}>
      <div style={{transform: `scale(${p})`, marginTop: -120, marginBottom: -140}}><Logo3D size={760} /></div>
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 96, color: T.fg, textTransform: 'uppercase', letterSpacing: -3, lineHeight: 1.05, marginTop: 50, opacity: p2, transform: `translateY(${(1 - p2) * 40}px)`}}>{title}</div>
      <div style={{fontFamily: SANS, fontSize: 48, color: T.mute, marginTop: 24, opacity: p2}}>{sub}</div>
      <div style={{marginTop: 50, background: C.yellow, color: C.bg, fontFamily: SANS, fontWeight: 900, fontSize: 56, padding: '22px 54px', borderRadius: 100, opacity: p2, transform: `scale(${0.9 + 0.1 * p2})`}}>{handle}</div>
      <div style={{fontFamily: SERIF, fontWeight: 900, fontSize: 56, color: T.fg, letterSpacing: 8, marginTop: 60, opacity: p2}}>GROWWIGO</div>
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
        <span key={i} style={{display: 'inline-block', margin: '0 8px', padding: '2px 12px', borderRadius: 12, color: i === idx ? C.bg : C.white, background: i === idx ? C.yellow : '#0B0B0B', border: '2px solid #ffffff33'}}>{x}</span>
      ))}
    </div>
  );
};

const Progress: React.FC<{total: number}> = ({total}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / total) * 100}%`, background: C.yellow}} />;
};

const Watermark: React.FC = () => (
  <Img src={staticFile(T.light ? 'brand/logo-black.png' : 'brand/logo-white.png')} style={{position: 'absolute', left: 70, bottom: 150, height: 90, opacity: 0.9}} />
);

const Fx: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, #000000cc 100%)'}} />
    <svg width="100%" height="100%" style={{position: 'absolute', opacity: 0.07, mixBlendMode: 'overlay'}}><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" /></filter><rect width="100%" height="100%" filter="url(#n)" /></svg>
  </AbsoluteFill>
);

const PRES = [slide({direction: 'from-right'}), wipe({direction: 'from-bottom'}), flip({direction: 'from-left'}), slide({direction: 'from-bottom'}), fade()];

export const Reel: React.FC<ReelProps> = (props) => {
  const total = totalFrames(props);
  const {width, height} = useVideoConfig();
  const ST = STYLES[props.style || ''];
  const P = props.style === 'spotlight' ? [fade()] : props.style === 'swiss' ? [wipe({direction: 'from-left'}), slide({direction: 'from-bottom'}), wipe({direction: 'from-right'})] : PRES;
  const tag = props.tag || props.topic.split(' (')[0].split(' - ')[0];
  Object.assign(T, props.theme === 'light' ? LIGHTT : DARKT);
  return (
    <AbsoluteFill>
      {!ST && (T.light ? <LightBg /> : <Bg />)}
      {ST && <ST.Bg />}
      {!ST && !T.light && <Floaters w={width} h={height} />}
      {props.music && <Audio src={staticFile(props.music)} volume={0.12} />}
      <TransitionSeries>
        {props.scenes.flatMap((s, i) => {
          const d = Math.round(s.dur * FPS);
          const cap = (s as any).cap as string | undefined;
          const el = (
            <TransitionSeries.Sequence key={'s' + i} durationInFrames={d}>
              <Ctx.Provider value={{i: i + 1, n: props.scenes.length, tag}}>
              <AbsoluteFill>
                {s.audio && <Audio src={staticFile(s.audio)} />}
                {ST && (() => { const Comp = ST.scenes[s.type === 'cta' && false ? 'cta' : s.type] as any; return <Comp {...s} />; })()}
                {!ST && s.type === 'hook' && <Hook {...s} />}
                {!ST && s.type === 'point' && <Point {...s} />}
                {!ST && s.type === 'cards' && <Cards {...s} />}
                {!ST && s.type === 'media' && <Media {...s} />}
                {!ST && s.type === 'cta' && <Cta {...s} />}
                {!ST && s.type === 'comment' && <CommentCta {...s} />}
                {cap && <Caption text={cap} dur={d} />}
              </AbsoluteFill>
              </Ctx.Provider>
            </TransitionSeries.Sequence>
          );
          return i < props.scenes.length - 1
            ? [el, <TransitionSeries.Transition key={'t' + i} presentation={P[i % P.length]} timing={linearTiming({durationInFrames: TR})} />]
            : [el];
        })}
      </TransitionSeries>
      {!ST && <Watermark />}
      {!ST && !T.light && <Fx />}
      <Progress total={total} />
    </AbsoluteFill>
  );
};
