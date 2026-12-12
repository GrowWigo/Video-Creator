import React, {useContext} from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {SANS} from '../theme';
import {Ctx, K, MONO, Mask, W, Y, prog, useSp} from './kit';

const CREAM = '#F3F0E8';
const Bg: React.FC = () => <AbsoluteFill style={{background: CREAM, backgroundImage: 'linear-gradient(#0000000a 1px, transparent 1px), linear-gradient(90deg, #0000000a 1px, transparent 1px)', backgroundSize: '64px 64px'}} />;
const Badge: React.FC<{label: string}> = ({label}) => {
  const p = useSp(0, 12);
  return <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><div style={{background: Y, color: K, fontFamily: SANS, fontWeight: 900, fontSize: 32, letterSpacing: 5, padding: '14px 34px', borderRadius: 100, transform: `scale(${p})`, border: `2px solid ${K}`}}>{label}</div></div>;
};
const Head: React.FC<{lines: string[]; hl?: number[]; size: number; top: number; delay?: number}> = ({lines, hl = [], size, top, delay = 8}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', top, left: 60, right: 60, textAlign: 'center'}}>
    {lines.map((l, i) => { const m = prog(f, delay + i * 6 + 8, delay + i * 6 + 30);
      return <Mask key={i} delay={delay + i * 6}><span style={{fontFamily: SANS, fontWeight: 900, fontSize: size, lineHeight: 1.08, letterSpacing: -4, color: K, backgroundImage: `linear-gradient(${Y},${Y})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 88%', backgroundSize: hl.includes(i) ? `${m * 100}% 42%` : '0 0', padding: '0 8px'}}>{l}</span></Mask>; })}</div>;
};
const Card: React.FC<{style?: any; children: React.ReactNode; delay?: number}> = ({style, children, delay = 14}) => {
  const f = useCurrentFrame(); const p = useSp(delay, 13);
  return <div style={{position: 'absolute', background: '#fff', borderRadius: 44, boxShadow: '0 30px 80px #0000001f, 0 2px 0 #0000000d', border: '2px solid #0000000d', transform: `translateY(${(1 - p) * 120 + Math.sin(f / 30) * 6}px) scale(${0.92 + 0.08 * p})`, opacity: p, ...style}}>{children}</div>;
};
const Check: React.FC<{p: number}> = ({p}) => <svg width="54" height="54" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill={K} opacity={p} /><path d="M7 12.5 L10.5 16 L17 8.5" stroke={Y} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="20" strokeDashoffset={20 * (1 - p)} /></svg>;

const hook = ({lines, hl = []}: any) => {
  const f = useCurrentFrame(); const txt = 'Create a poster in my brand style';
  const n = Math.min(txt.length, Math.max(0, Math.floor((f - 24) * 0.9)));
  return <AbsoluteFill><Badge label="NEW" /><Head lines={lines} hl={hl} size={118} top={300} />
    <Card delay={20} style={{left: 90, top: 1030, width: 900, height: 230, display: 'flex', alignItems: 'center', gap: 30, padding: '0 44px'}}>
      <div style={{width: 74, height: 74, borderRadius: 37, border: `3px solid ${K}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 46, color: K}}>+</div>
      <div style={{flex: 1, fontFamily: SANS, fontSize: 44, color: K, fontWeight: 600}}>{txt.slice(0, n)}<span style={{opacity: Math.floor(f / 8) % 2, color: '#C99700'}}>|</span></div>
      <div style={{width: 92, height: 92, borderRadius: 46, background: Y, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={K} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19 V5 M5 12 L12 5 L19 12" /></svg></div></Card>
  </AbsoluteFill>;
};
const point = ({num, title, body}: any) => {
  const f = useCurrentFrame(); const w = title.split(' ');
  return <AbsoluteFill><Badge label={`STEP ${num}`} /><Head lines={[title]} hl={[0]} size={104} top={290} />
    <div style={{position: 'absolute', top: 560, left: 90, right: 90, textAlign: 'center', fontFamily: SANS, fontSize: 48, lineHeight: 1.35, color: '#4d4a40', opacity: prog(f, 20, 40)}}>{body}</div>
    <Card delay={26} style={{left: 90, top: 880, width: 900, height: 520, padding: 50}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26}}><div style={{width: 86, height: 86, borderRadius: 26, background: Y, border: `2px solid ${K}`}} /><div style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: K}}>{title}</div></div>
      <div style={{display: 'flex', gap: 24, marginTop: 50}}>{[Y, K, '#fff', '#B9B3A3'].map((c, i) => <div key={i} style={{width: 110, height: 110, borderRadius: 55, background: c, border: `3px solid ${K}`, transform: `scale(${prog(f, 40 + i * 5, 58 + i * 5)})`}} />)}</div>
      <div style={{marginTop: 56, height: 22, borderRadius: 11, background: '#0000000f'}}><div style={{height: 22, borderRadius: 11, background: K, width: `${prog(f, 50, 100) * 100}%`}} /></div>
      <div style={{marginTop: 22, fontFamily: MONO, fontSize: 30, color: '#4d4a40'}}>{Math.round(prog(f, 50, 100) * 100)}% saved</div>
    </Card></AbsoluteFill>;
};
const media = ({src, startFrom = 0, title, source}: any) => {
  const p = useSp(14, 15), f = useCurrentFrame(); const {i} = useContext(Ctx);
  return <AbsoluteFill><Badge label={`STEP ${i}`} /><Head lines={[title]} hl={[0]} size={78} top={285} />
    <div style={{position: 'absolute', left: 260, top: 470, width: 560, height: 1010, borderRadius: 84, background: K, padding: 16, boxShadow: '0 50px 100px #0000003a', transform: `translateY(${(1 - p) * 700}px) rotate(${(1 - p) * 6}deg)`}}>
      <div style={{width: '100%', height: '100%', borderRadius: 70, overflow: 'hidden', position: 'relative'}}>
        <OffthreadVideo src={staticFile(src)} startFrom={startFrom * 30} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.02 + f * 0.0007})`}} />
        <div style={{position: 'absolute', top: 14, left: '50%', width: 150, height: 38, marginLeft: -75, borderRadius: 20, background: K}} /></div></div>
    <div style={{position: 'absolute', left: 90, top: 1330, background: '#fff', border: `2px solid ${K}`, borderRadius: 100, padding: '14px 30px', fontFamily: MONO, fontSize: 28, color: K, opacity: p, boxShadow: '8px 8px 0 #0B0B0B'}}>● Official demo · {source}</div></AbsoluteFill>;
};
const cards = ({title, cards}: any) => {
  const f = useCurrentFrame(); const {i} = useContext(Ctx);
  return <AbsoluteFill><Badge label={`STEP ${i}`} /><Head lines={[title]} hl={[0]} size={90} top={285} />
    {cards.map((c: string, k: number) => <Card key={k} delay={18 + k * 8} style={{left: 90, top: 640 + k * 240, width: 900, height: 200, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px'}}>
      <div style={{width: 94, height: 94, borderRadius: 47, background: Y, border: `2px solid ${K}`, fontFamily: SANS, fontWeight: 900, fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: K}}>{k + 1}</div>
      <div style={{flex: 1, fontFamily: SANS, fontWeight: 800, fontSize: 54, letterSpacing: -1.5, color: K}}>{c}</div><Check p={prog(f, 36 + k * 10, 52 + k * 10)} /></Card>)}</AbsoluteFill>;
};
const comment = ({keyword, title, handle}: any) => {
  const f = useCurrentFrame(); const n = Math.min(keyword.length, Math.max(0, Math.floor((f - 34) / 4)));
  return <AbsoluteFill><Badge label="YOUR TURN" /><Head lines={[title]} hl={[0]} size={104} top={290} />
    <Card delay={14} style={{left: 90, top: 700, width: 900, height: 420, padding: 50}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 24}}><div style={{width: 84, height: 84, borderRadius: 42, background: Y, border: `2px solid ${K}`}} /><div style={{fontFamily: SANS, fontWeight: 800, fontSize: 44, color: K}}>you <span style={{color: '#8a8575', fontWeight: 500}}>· now</span></div></div>
      <div style={{marginTop: 40, display: 'inline-block', background: K, color: Y, fontFamily: SANS, fontWeight: 900, fontSize: 90, letterSpacing: 2, padding: '12px 40px', borderRadius: 28}}>{keyword.slice(0, n)}<span style={{opacity: Math.floor(f / 8) % 2}}>|</span></div>
    </Card>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1210, textAlign: 'center', opacity: prog(f, 40, 56)}}><span style={{background: K, color: '#fff', fontFamily: SANS, fontWeight: 900, fontSize: 50, padding: '22px 54px', borderRadius: 100}}>Follow {handle}</span></div></AbsoluteFill>;
};
const cta = ({title, sub, handle}: any) => {
  const f = useCurrentFrame(); const p = prog(f, 0, 30);
  return <AbsoluteFill><Badge label="GROWWIGO" /><AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 70px'}}>
    <Img src={staticFile('brand/symbol.png')} style={{width: 340, transform: `scale(${p}) rotate(${(1 - p) * -40}deg)`}} />
    <Head lines={[title]} hl={[0]} size={96} top={1000} delay={12} />
    <div style={{position: 'absolute', top: 1350, fontFamily: SANS, fontSize: 46, color: '#4d4a40', opacity: prog(f, 24, 40)}}>{sub}</div>
    <div style={{position: 'absolute', top: 1440, background: K, color: '#fff', fontFamily: SANS, fontWeight: 900, fontSize: 50, padding: '22px 54px', borderRadius: 100, opacity: prog(f, 30, 46)}}>{handle}</div></AbsoluteFill></AbsoluteFill>;
};
export const uistory = {scenes: {hook, point, media, cards, comment, cta}, Bg};
