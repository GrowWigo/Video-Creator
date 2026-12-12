import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {staticFile, useCurrentFrame} from 'remotion';
import {useLoader} from '@react-three/fiber';
import {TextureLoader, DoubleSide} from 'three';

const rnd = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const Gold: React.FC = () => <meshStandardMaterial color="#FFD500" metalness={0.55} roughness={0.18} emissive="#4a3600" />;
const Lights: React.FC = () => (<><ambientLight intensity={0.7} /><directionalLight position={[3, 4, 5]} intensity={3} color="#fff4c2" /><directionalLight position={[-4, -2, 2]} intensity={1.4} color="#ffb300" /></>);

// Poore reel ke peeche: floating gold spheres + rotating rings (depth parallax)
export const Floaters: React.FC<{w: number; h: number}> = ({w, h}) => {
  const f = useCurrentFrame();
  const items = useMemo(() => Array.from({length: 14}, (_, i) => ({x: (rnd(i + 1) - 0.5) * 3.6, y: (rnd(i + 20) - 0.5) * 6.4, z: -4 + rnd(i + 40) * 3.2, r: 0.05 + rnd(i + 60) * 0.16, s: 0.5 + rnd(i + 80)})), []);
  return (
    <ThreeCanvas width={w} height={h} camera={{position: [0, 0, 6], fov: 50}} style={{position: 'absolute', inset: 0}}>
      <Lights />
      <group rotation={[0, Math.sin(f / 90) * 0.25, 0]}>
        {items.map((o, i) => (
          <mesh key={i} position={[o.x + Math.sin(f / 40 * o.s + i) * 0.15, o.y + Math.cos(f / 50 * o.s + i) * 0.25 + Math.sin(f / 120) * 0.3, o.z]}>
            <sphereGeometry args={[o.r, 32, 32]} /><Gold />
          </mesh>
        ))}
        <mesh position={[1.2, 2.3, -3]} rotation={[f / 50, f / 70, 0]}><torusGeometry args={[0.6, 0.09, 24, 64]} /><Gold /></mesh>
        <mesh position={[-1.1, -2.4, -2.5]} rotation={[f / 60, f / 45, 1]}><torusKnotGeometry args={[0.3, 0.09, 120, 16]} /><Gold /></mesh>
      </group>
    </ThreeCanvas>
  );
};

const LogoLayers: React.FC<{spin: number}> = ({spin}) => {
  const tex = useLoader(TextureLoader, staticFile('brand/symbol.png'));
  return (
    <group rotation={[0.15, spin, 0]}>
      {Array.from({length: 9}, (_, i) => (
        <mesh key={i} position={[0, 0, -i * 0.035]}>
          <planeGeometry args={[2.6, 2.6]} />
          <meshBasicMaterial map={tex} transparent side={DoubleSide} color={i === 0 ? '#ffffff' : `hsl(45,100%,${34 - i * 2}%)`} alphaTest={0.4} />
        </mesh>
      ))}
    </group>
  );
};

// 3D extruded rotating logo + orbiting spheres
export const Logo3D: React.FC<{size: number; scale?: number}> = ({size, scale = 1}) => {
  const f = useCurrentFrame();
  return (
    <ThreeCanvas width={size} height={size} camera={{position: [0, 0, 5], fov: 40}} style={{background: 'transparent'}}>
      <Lights />
      <group scale={scale} position={[0, Math.sin(f / 18) * 0.08, 0]}>
        <LogoLayers spin={Math.sin(f / 30) * 0.6 + f * 0.015} />
        {Array.from({length: 6}, (_, i) => {
          const a = f / 25 + (i * Math.PI * 2) / 6;
          return <mesh key={i} position={[Math.cos(a) * 2, Math.sin(a * 1.3) * 0.6, Math.sin(a) * 1.2]}><sphereGeometry args={[0.1 + (i % 3) * 0.04, 24, 24]} /><Gold /></mesh>;
        })}
      </group>
    </ThreeCanvas>
  );
};
