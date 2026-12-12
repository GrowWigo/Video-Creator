import React, {useContext} from 'react';
import {AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame, Img} from 'remotion';
import {SANS} from '../theme';
import {Ctx, K, MONO, Mask, W, Y, prog} from './kit';

const Corner: React.FC<{dark?: boolean}> = ({dark}) => {
  const {i, n} = useContext(Ctx); const col = dark ? W : K;
  const st: any = {position: 'absolute', top: 52, fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: col};
  return <><div style={{...st, left: 60}}>GROWWIGO®</div><div style={{...st, right: 60}}>{String(i + 1).padStart(2, '0')}/{String(n).padStart(2, '0')}</div></>;
};
const Marquee: React.FC<{dark?: boolean}> = ({dark}) => {
  const f = useCurrentFrame(); const {tag} = useContext(Ctx);
  const t = (tag.toUpperCase() + '  /  ').repeat(8);
  return <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, height: 64, background: dark ? Y : K, overflow: 'hidden', display: 'flex', alignItems: 'center'}}>
    <div style={{whiteSpace: 'nowrap', fontFamily: SANS, fontWeight: 900, fontSize: 34, color: dark ? K : Y, transform: `translateX(${-(f * 5) % 900}px)`}}>{t}</div></div>;
};
const Dots: React.FC<{c: string; style: any}> = ({c, style}) => <div style={{position: 'absolute', backgroundImage: `radial-gradient(${c} 5px, transparent 5.5px)`, backgroundSize: '30px 30px', ...style}} />;
const Pill: React.FC<{bg: string; fg: string; size: number; children: React.ReactNode; style?: any}> = ({bg, fg, size, children, style}) =>
  <div style={{display: 'inline-block', background: bg, color: fg, fontFamily: SANS, fontWeight: 900, fontSize: size, padding: `${size * 0.2}px ${size * 0.5}px`, borderRadius: 100, ...style}}>{children}</div>;

const hook = ({lines, hl = []}: any) => {
  const f = useCurrentFrame(); const m = prog(f, 0, 26), m2 = prog(f, 14, 44);
  const size = Math.min(200, Math.floor(940 / (Math.max(...lines.map((l: string) => l.length)) * 0.6)));
  return <AbsoluteFill style={{background: Y}}><Corner />
    <Dots c={K} style={{left: 60, top: 190, width: 420, height: 300, opacity: m}} />
    <div style={{position: 'absolute', top: 190, right: 70, width: 300, height: 300, background: K, borderRadius: `${interpolate(m2, [0, 1], [50, 14])}%`, transform: `scale(${m}) rotate(${(1 - m2) * -90}deg)`}} />
    <AbsoluteFill style={{justifyContent: 'center', padding: '120px 60px 0'}}>
      {lines.map((l: string, i: number) => <Mask key={i} delay={6 + i * 6}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: size, lineHeight: 0.98, letterSpacing: -6, textTransform: 'uppercase', color: hl.includes(i) ? Y : K, background: hl.includes(i) ? K : 'transparent', padding: hl.includes(i) ? '0 24px' : 0, display: 'inline-block'}}>{l}</div></Mask>)}
    </AbsoluteFill><Marquee /></AbsoluteFill>;
};
const point = ({num, title, body}: any) => {
  const f = useCurrentFrame(); const m = prog(f, 0, 28);
  return <AbsoluteFill style={{background: K}}><Corner dark />
    {[0, 1, 2].map((k) => <div key={k} style={{position: 'absolute', left: -260, top: 700, width: 900, height: 900, borderRadius: '50%', border: `6px solid ${Y}`, transform: `scale(${0.3 + prog(f, k * 6, k * 6 + 34) * (0.55 + k * 0.25)})`, opacity: 0.55 - k * 0.15}} />)}
    <div style={{position: 'absolute', right: -20, top: 110, fontSize: 760, fontWeight: 900, fontFamily: SANS, color: 'transparent', WebkitTextStroke: `5px ${Y}`, lineHeight: 1, transform: `translateX(${(1 - m) * 300}px)`, opacity: m}}>{num}</div>
    <AbsoluteFill style={{justifyContent: 'flex-end', padding: '0 60px 330px'}}>
      <Mask delay={6}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: 124, lineHeight: 1, letterSpacing: -5, textTransform: 'uppercase', color: W}}>{title}</div></Mask>
      <Mask delay={14}><div style={{fontFamily: SANS, fontSize: 50, lineHeight: 1.3, color: W, opacity: 0.75, marginTop: 30}}>{body}</div></Mask>
      <div style={{height: 10, background: Y, marginTop: 40, width: `${prog(f, 16, 50) * 100}%`}} />
    </AbsoluteFill><Marquee dark /></AbsoluteFill>;
};
const media = ({src, startFrom = 0, ratio = 16 / 9, title, source}: any) => {
  const f = useCurrentFrame(); const m = prog(f, 4, 34);
  const Wd = 900, H = Math.round(Wd / ratio);
  const clip = `inset(${(1 - m) * 50}% ${(1 - m) * 50}% ${(1 - m) * 50}% ${(1 - m) * 50}% round 36px)`;
  return <AbsoluteFill style={{background: W}}><Corner />
    <div style={{position: 'absolute', top: 170, left: 60, right: 60}}><Mask delay={2}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: 88, lineHeight: 1, letterSpacing: -4, textTransform: 'uppercase', color: K}}>{title}</div></Mask></div>
    <div style={{position: 'absolute', left: 90 + 24, top: 520 + 24, width: Wd, height: H, borderRadius: 36, background: Y, opacity: m, transform: `scale(${0.9 + 0.1 * m})`}} />
    <div style={{position: 'absolute', left: 90, top: 520, width: Wd, height: H, clipPath: clip}}>
      <OffthreadVideo src={staticFile(src)} startFrom={startFrom * 30} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.15 - 0.1 * m + f * 0.0008})`}} /></div>
    <div style={{position: 'absolute', left: 90, top: 520 + H + 70, opacity: m}}><Pill bg={K} fg={Y} size={30} style={{fontFamily: MONO}}>● OFFICIAL DEMO — {source}</Pill></div>
    <Marquee /></AbsoluteFill>;
};
const cards = ({title, cards}: any) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: Y}}><Corner />
    <div style={{position: 'absolute', top: 170, left: 60, right: 60}}><Mask delay={2}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: 96, lineHeight: 1, letterSpacing: -4, textTransform: 'uppercase', color: K}}>{title}</div></Mask></div>
    {cards.map((c: string, i: number) => { const p = prog(f, 8 + i * 8, 34 + i * 8); const dark = i % 2 === 0;
      return <div key={i} style={{position: 'absolute', left: 60, top: 520 + i * 290, width: 960, height: 250, borderRadius: 28, background: dark ? K : W, color: dark ? W : K, display: 'flex', alignItems: 'center', padding: '0 50px', gap: 40, transform: `translateX(${(1 - p) * -1200}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 44, color: dark ? Y : K, fontWeight: 700}}>0{i + 1}</div>
        <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 64, lineHeight: 1.05, letterSpacing: -2}}>{c}</div></div>; })}
    <Marquee /></AbsoluteFill>;
};
const comment = ({keyword, title, handle}: any) => {
  const f = useCurrentFrame(); const m = prog(f, 0, 26);
  return <AbsoluteFill style={{background: K}}><Corner dark />
    <AbsoluteFill style={{background: Y, clipPath: `circle(${m * 150}% at 50% 55%)`, justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 60px'}}>
      <div style={{fontFamily: MONO, fontSize: 40, letterSpacing: 3, color: K, marginBottom: 30, opacity: prog(f, 14, 30)}}>{title.toUpperCase()}</div>
      <Mask delay={12}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: 190, letterSpacing: -8, lineHeight: 0.95, color: K}}>COMMENT</div></Mask>
      <Mask delay={18}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: 190, letterSpacing: -8, lineHeight: 1, color: Y, background: K, padding: '0 36px', borderRadius: 24, display: 'inline-block'}}>{keyword}</div></Mask>
      <div style={{marginTop: 60, opacity: prog(f, 28, 44)}}><Pill bg={K} fg={W} size={48}>Follow {handle}</Pill></div>
    </AbsoluteFill><Marquee dark /></AbsoluteFill>;
};
const cta = ({title, sub, handle}: any) => {
  const f = useCurrentFrame(); const m = prog(f, 0, 26);
  return <AbsoluteFill style={{background: Y, justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 60px'}}><Corner />
    <div style={{width: 360, height: 360, borderRadius: `${interpolate(m, [0, 1], [50, 14])}%`, background: K, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${m})`}}><Img src={staticFile('brand/symbol.png')} style={{width: 260}} /></div>
    <Mask delay={10}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: 110, letterSpacing: -4, lineHeight: 1, textTransform: 'uppercase', color: K, marginTop: 60}}>{title}</div></Mask>
    <div style={{fontFamily: SANS, fontSize: 46, color: K, marginTop: 20, opacity: prog(f, 20, 36)}}>{sub}</div>
    <div style={{marginTop: 50, opacity: prog(f, 24, 40)}}><Pill bg={K} fg={Y} size={52}>{handle}</Pill></div><Marquee /></AbsoluteFill>;
};
export const swiss = {scenes: {hook, point, media, cards, comment, cta}, Bg: () => <AbsoluteFill style={{background: K}} />};
