import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Zamora} from '../Zamora';

export const Act3: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const s = Math.min(width, height) / 1080;
  const title = spring({frame: frame - 45, fps, config: {damping: 13, stiffness: 80}});
  const fade = interpolate(frame, [255, 300], [1, 0]);
  return (
    <AbsoluteFill style={{background: '#070605', opacity: fade}}>
      {Array.from({length: 16}).map((_, i) => {
        const y = ((frame * (2 + (i % 4)) + i * 173) % (height + 160)) - 80;
        return <div key={i} style={{position: 'absolute', left: (i * 137) % width, top: y, width: 120 * s, height: 58 * s, background: '#2ecc71', borderRadius: 8, opacity: 0.5, transform: `rotate(${Math.sin(frame / 9 + i) * 24}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial Black', color: '#0c2b18', fontSize: 32 * s}}>$</div>;
      })}
      <div style={{position: 'absolute', left: '50%', bottom: height * 0.04, transform: 'translateX(-50%)'}}>
        <Zamora frame={frame} pose="cross" scale={s * 1.05} />
      </div>
      <div style={{position: 'absolute', top: height * 0.07, width: '100%', textAlign: 'center', transform: `scale(${title})`, opacity: title}}>
        <div style={{fontFamily: 'Arial Black, Arial', fontSize: 92 * s, color: '#fff'}}>z. — SOLO BUILDER</div>
        <div style={{fontFamily: 'Arial', fontSize: 44 * s, color: '#d4af37', marginTop: 14}}>Design + Code + Ship</div>
        <div style={{fontFamily: 'Arial', fontSize: 32 * s, color: '#9a938a', marginTop: 10}}>zarzmra.com</div>
      </div>
    </AbsoluteFill>
  );
};
