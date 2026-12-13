import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Zamora} from '../Zamora';

const Bill: React.FC<{frame: number; i: number; w: number; h: number; s: number}> = ({frame, i, w, h, s}) => {
  const p = spring({frame: frame - 60 - i * 16, fps: 30, config: {damping: 11, stiffness: 80}});
  const x = interpolate(p, [0, 1], [w + 220, w * 0.62 + (i % 4) * 90 * s]);
  const y = interpolate(p, [0, 1], [h * 0.15, h * 0.72 - Math.floor(i / 4) * 62 * s]);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 190 * s, height: 92 * s, background: '#2ecc71', border: '5px solid #0c2b18', borderRadius: 12, transform: `rotate(${-14 + i * 5}deg) scale(${p})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial Black', fontSize: 52 * s, color: '#0c2b18'}}>$</div>
  );
};

export const Act2: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const s = Math.min(width, height) / 1080;
  const zoom = interpolate(frame, [0, 300], [1, 1.14]);
  const cards = ['#d4af37', '#2ecc71', '#4da3ff', '#f0b23f', '#ffffff'];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 65% 35%, #241b0d, #070605 65%)', transform: `scale(${zoom})`}}>
      {cards.map((c, i) => {
        const p = spring({frame: frame - 20 - i * 22, fps, config: {damping: 10, stiffness: 95}});
        return <div key={i} style={{position: 'absolute', right: width * 0.12 + (i % 2) * 300 * s, top: height * 0.14 + i * 92 * s, width: 330 * s, height: 70 * s, borderRadius: 16, background: c, opacity: 0.92, transform: `translateX(${(1 - p) * 520}px) scale(${p})`}} />;
      })}
      <div style={{position: 'absolute', left: width * 0.34, top: height * 0.62, fontFamily: 'monospace', fontSize: 34 * s, color: '#2ecc71', lineHeight: 1.5}}>
        {'const ship = () => deploy();'}<br />{'tokens.ready(); api.live();'}
      </div>
      {Array.from({length: 12}).map((_, i) => <Bill key={i} frame={frame} i={i} w={width} h={height} s={s} />)}
      <div style={{position: 'absolute', left: width * 0.1, bottom: height * 0.05}}>
        <Zamora frame={frame} pose="type" scale={s} />
      </div>
    </AbsoluteFill>
  );
};
