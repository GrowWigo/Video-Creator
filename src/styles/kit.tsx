import React, {createContext} from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
export const Ctx = createContext({i: 0, n: 1, tag: ''});
export const useSp = (delay = 0, damping = 14, stiff = 120) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, stiffness: stiff, mass: 0.7}});
};
export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const prog = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
export const Mask: React.FC<{delay?: number; children: React.ReactNode}> = ({delay = 0, children}) => {
  const p = useSp(delay, 16, 140);
  return <div style={{overflow: 'hidden', paddingBottom: '0.1em'}}><div style={{transform: `translateY(${(1 - p) * 115}%)`}}>{children}</div></div>;
};
export const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
export const K = '#0B0B0B', Y = '#FFD500', W = '#F2EFE6', GOLD = '#C99700';
