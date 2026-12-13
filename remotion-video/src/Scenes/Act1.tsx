import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Zamora} from '../Zamora';

export const Act1: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const title = interpolate(frame, [0, 25, 80, 105], [0, 1, 1, 0]);
  const walkX = interpolate(frame, [90, 230], [-420, width * 0.18], {extrapolateRight: 'clamp'});
  const screenIn = spring({frame: frame - 210, fps, config: {damping: 14}});
  const s = Math.min(width, height) / 1080;
  return (
    <AbsoluteFill style={{background: '#070605'}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: title}}>
        <span style={{fontFamily: 'Arial Black, Arial', fontSize: 190 * s, color: '#d4af37'}}>z.</span>
      </div>
      <div style={{position: 'absolute', right: width * 0.1, top: height * 0.18, width: 560 * s, height: 380 * s, borderRadius: 28, background: '#111318', border: '6px solid #2a2e38', transform: `scale(${screenIn})`, opacity: screenIn}} />
      <div style={{position: 'absolute', left: walkX, bottom: height * 0.06}}>
        <Zamora frame={frame} pose={frame < 235 ? 'walk' : 'type'} scale={s} />
      </div>
    </AbsoluteFill>
  );
};
