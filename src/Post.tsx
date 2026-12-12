import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, SANS, SERIF} from './theme';

export type PostProps = {kicker: string; title: string; hl: string; sub: string; handle: string};
export const Post: React.FC<PostProps> = ({kicker, title, hl, sub, handle}) => (
  <AbsoluteFill style={{background: C.bg, fontFamily: SANS, padding: 80}}>
    <div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', right: -250, top: -150, background: `radial-gradient(circle, ${C.yellow}66, transparent 65%)`}} />
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${C.white}08 1px, transparent 1px), linear-gradient(90deg, ${C.white}08 1px, transparent 1px)`, backgroundSize: '90px 90px'}} />
    <Img src={staticFile('brand/symbol.png')} style={{position: 'absolute', right: 70, top: 70, width: 230, filter: `drop-shadow(0 0 50px ${C.yellow}99)`}} />
    <div style={{position: 'absolute', left: 80, right: 80, top: 330}}>
      <div style={{color: C.yellow, fontWeight: 800, fontSize: 34, letterSpacing: 8, textTransform: 'uppercase', marginBottom: 30}}>{kicker}</div>
      <div style={{color: C.white, fontWeight: 900, fontSize: 124, lineHeight: 1.02, letterSpacing: -4, textTransform: 'uppercase'}}>
        {title} <span style={{background: C.yellow, color: C.bg, padding: '0 22px', borderRadius: 18, display: 'inline-block', marginTop: 12}}>{hl}</span>
      </div>
      <div style={{color: C.mute, fontSize: 46, lineHeight: 1.35, marginTop: 50}}>{sub}</div>
    </div>
    <div style={{position: 'absolute', left: 80, right: 80, bottom: 70, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <Img src={staticFile('brand/logo-white.png')} style={{height: 100}} />
      <div style={{background: C.yellow, color: C.bg, fontWeight: 900, fontSize: 38, padding: '16px 40px', borderRadius: 100}}>{handle}</div>
    </div>
  </AbsoluteFill>
);
