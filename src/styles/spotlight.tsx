import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {SANS} from '../theme';
import {GOLD, K, MONO, Mask, W, Y, prog, useSp} from './kit';

const SCRIPT: any = {fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontWeight: 400, color: GOLD, letterSpacing: -2};
const Icon: React.FC<{k: number; size?: number}> = ({k, size = 34}) => {
  const d = ['M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z', 'M5 19 L19 5 M9 5 H19 V15', 'M12 4 V20 M4 12 H20'][k % 3];
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={k % 3 === 0 ? K : 'none'} stroke={K} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
};
const Chip: React.FC<{x: number; y: number; k: number; d: number}> = ({x, y, k, d}) => {
  const f = useCurrentFrame(); const p = useSp(14 + d * 4, 10);
  return <div style={{position: 'absolute', left: x, top: y, width: 80, height: 80, borderRadius: 24, background: '#fff', boxShadow: '0 16px 44px #0002', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${Math.sin(f / 22 + d) * 10}px) scale(${p})`}}><Icon k={k} /></div>;
};
const Beam: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame(); const p = prog(f, 0, 24);
  const clip = `polygon(${46 * (1 - p)}% 0, ${54 + 46 * p}% 0, ${88 + 12 * p}% 100%, ${12 * (1 - p)}% 100%)`;
  return <AbsoluteFill style={{background: '#050505'}}>
    <div style={{position: 'absolute', left: '50%', top: 40, width: 44, height: 84, marginLeft: -22, borderRadius: 12, background: '#fff', opacity: 1 - p * 1.4, boxShadow: '0 0 60px 20px #ffffff88'}} />
    <div style={{position: 'absolute', inset: 0, clipPath: clip, background: `radial-gradient(circle at 92% 96%, ${Y}66, transparent 42%), #FBF8F1`}}>{children}</div></AbsoluteFill>;
};
const Title: React.FC<{text: string; size: number; delay?: number}> = ({text, size, delay = 12}) => {
  const w = text.split(' '); const last = w.pop();
  return <Mask delay={delay}><div style={{fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1.04, letterSpacing: -4, color: K}}>{w.join(' ')} <span style={{...SCRIPT, fontSize: size * 1.08}}>{last}</span></div></Mask>;
};
const Pillk: React.FC<{children: React.ReactNode; light?: boolean; size?: number}> = ({children, light, size = 40}) =>
  <div style={{display: 'inline-block', background: light ? '#fff' : K, color: light ? K : '#fff', fontFamily: SANS, fontWeight: 700, fontSize: size, padding: `${size * 0.3}px ${size * 0.7}px`, borderRadius: 100, boxShadow: light ? '0 12px 40px #0002' : 'none'}}>{children}</div>;

const hook = ({lines, hl = []}: any) =>
  <Beam><Chip x={820} y={190} k={0} d={0} /><Chip x={90} y={250} k={1} d={1} /><Chip x={900} y={1250} k={2} d={2} />
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 90px'}}>
      {lines.map((l: string, i: number) => <Mask key={i} delay={14 + i * 6}>{hl.includes(i)
        ? <div style={{...SCRIPT, fontSize: 168, lineHeight: 1.05}}>{l}</div>
        : <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 124, lineHeight: 1.04, letterSpacing: -5, color: K}}>{l}</div>}</Mask>)}
    </AbsoluteFill></Beam>;
const point = ({num, title, body}: any) => {
  const f = useCurrentFrame();
  return <Beam><Chip x={830} y={210} k={num} d={0} /><Chip x={100} y={1300} k={num + 1} d={1} />
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 90px'}}>
      <div style={{fontFamily: MONO, fontSize: 34, letterSpacing: 4, color: K, opacity: prog(f, 12, 28), marginBottom: 30}}>0{num} /</div>
      <Title text={title} size={118} />
      <div style={{fontFamily: SANS, fontSize: 48, lineHeight: 1.35, color: '#5b5648', marginTop: 40, opacity: prog(f, 22, 40), transform: `translateY(${(1 - prog(f, 22, 40)) * 30}px)`}}>{body}</div>
    </AbsoluteFill></Beam>;
};
const media = ({src, startFrom = 0, ratio = 16 / 9, title, source}: any) => {
  const f = useCurrentFrame(); const p = useSp(16, 16);
  const Wd = 900, H = Math.round(Wd / ratio);
  return <Beam><Chip x={850} y={150} k={0} d={0} />
    <div style={{position: 'absolute', top: 190, left: 90, right: 130}}><Title text={title} size={90} /></div>
    <div style={{position: 'absolute', left: 90, top: 560, width: Wd, height: H, borderRadius: 40, overflow: 'hidden', boxShadow: '0 50px 100px #0004', transform: `translateY(${(1 - p) * 200}px) rotate(${-2.5 * p}deg) scale(${1 + f * 0.0005})`, opacity: p}}>
      <OffthreadVideo src={staticFile(src)} startFrom={startFrom * 30} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
    <div style={{position: 'absolute', left: 90, top: 560 + H + 70, opacity: p}}><Pillk>Official demo · {source}</Pillk></div></Beam>;
};
const cards = ({title, cards}: any) => {
  const f = useCurrentFrame();
  return <Beam><div style={{position: 'absolute', top: 190, left: 90, right: 90}}><Title text={title} size={96} /></div>
    {cards.map((c: string, i: number) => { const p = prog(f, 22 + i * 8, 46 + i * 8);
      return <div key={i} style={{position: 'absolute', left: 90, top: 520 + i * 250, width: 900, height: 200, borderRadius: 40, background: '#fff', boxShadow: '0 24px 60px #0002', display: 'flex', alignItems: 'center', gap: 36, padding: '0 44px', opacity: p, transform: `translateY(${(1 - p) * 80}px)`}}>
        <div style={{width: 96, height: 96, borderRadius: 28, background: Y, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon k={i} size={46} /></div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 56, letterSpacing: -1.5, color: K}}>{c}</div></div>; })}</Beam>;
};
const comment = ({keyword, title, handle}: any) => {
  const f = useCurrentFrame();
  return <Beam><AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 80px'}}>
    <Title text={title} size={104} />
    <div style={{marginTop: 60, opacity: prog(f, 24, 42), transform: `translateY(${(1 - prog(f, 24, 42)) * 40}px)`}}>
      <div style={{display: 'inline-flex', alignItems: 'baseline', gap: 24, background: K, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 60, padding: '30px 56px', borderRadius: 100}}>Comment <span style={{...SCRIPT, color: Y, fontSize: 84}}>{keyword}</span></div></div>
    <div style={{marginTop: 44, opacity: prog(f, 32, 48)}}><Pillk light>Follow {handle}</Pillk></div></AbsoluteFill></Beam>;
};
const cta = ({title, sub, handle}: any) => {
  const f = useCurrentFrame(); const p = prog(f, 10, 36);
  return <Beam><AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 80px'}}>
    <Img src={staticFile('brand/symbol.png')} style={{width: 380, filter: `blur(${(1 - p) * 24}px) drop-shadow(0 30px 50px #C9970055)`, opacity: p, transform: `scale(${0.8 + 0.2 * p})`}} />
    <div style={{marginTop: 50}}><Title text={title} size={100} delay={20} /></div>
    <div style={{fontFamily: SANS, fontSize: 46, color: '#5b5648', marginTop: 20, opacity: prog(f, 30, 46)}}>{sub}</div>
    <div style={{marginTop: 44, opacity: prog(f, 34, 50)}}><Pillk>{handle}</Pillk></div></AbsoluteFill></Beam>;
};
export const spotlight = {scenes: {hook, point, media, cards, comment, cta}, Bg: () => <AbsoluteFill style={{background: '#050505'}} />};
