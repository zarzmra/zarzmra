import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';

export type Pose = 'walk' | 'type' | 'cross';

/**
 * Zamora — original character. 18, Mexican, light brown skin, short messy
 * black hair with a raised lock, confident smirk, oversized cream/gold
 * jacket, white shirt, dark pants, white sneakers, amber headphones around
 * the neck, discreet gold chain. Hand-drawn feel: thick outline, warm
 * shading, squash-and-stretch, blinking eyes, animated hands with fingers.
 */
export const Zamora: React.FC<{frame: number; pose: Pose; scale?: number}> = ({frame, pose, scale = 1}) => {
  const {fps} = useVideoConfig();
  const blink = frame % 105 > 100 ? 0.12 : 1; // blink every ~3.5s
  const bob = Math.sin(frame / 6) * (pose === 'walk' ? 10 : 4);
  const swing = pose === 'walk' ? Math.sin(frame / 5) * 26 : 0;
  const typeL = pose === 'type' ? Math.sin(frame * 1.7) * 14 : 0;
  const typeR = pose === 'type' ? Math.cos(frame * 1.9) * 14 : 0;
  const squash = 1 + Math.sin(frame / 7) * 0.02;
  const pop = spring({frame, fps, config: {damping: 12, stiffness: 90}});
  const hairLag = interpolate(Math.sin(frame / 8), [-1, 1], [-4, 4]);

  const hand = (x: number, y: number, flip = 1) => (
    <g transform={`translate(${x} ${y}) scale(${flip} 1)`}>
      <ellipse cx="0" cy="0" rx="26" ry="30" fill="#c98a5e" stroke="#14100c" strokeWidth="7" />
      {[-18, -6, 6, 18].map((dx, i) => (
        <path key={i} d={`M${dx} 22 q${dx / 3} 26 ${dx / 2} 34`} fill="none" stroke="#14100c" strokeWidth="9" strokeLinecap="round" />
      ))}
    </g>
  );

  return (
    <svg width={520 * scale} height={780 * scale} viewBox="0 0 520 780" style={{overflow: 'visible'}}>
      <g transform={`translate(260 ${bob}) scale(${pop} ${pop * squash}) translate(-260 0)`}>
        {/* legs: dark pants, white sneakers */}
        <path d={`M215 520 l${-swing} 170 h64 l14 -150 z`} fill="#1d1f26" stroke="#14100c" strokeWidth="8" />
        <path d={`M305 520 l${swing} 170 h-64 l-14 -150 z`} fill="#23262f" stroke="#14100c" strokeWidth="8" />
        <ellipse cx={215 - swing} cy="705" rx="58" ry="24" fill="#fff" stroke="#14100c" strokeWidth="8" />
        <ellipse cx={305 + swing} cy="705" rx="58" ry="24" fill="#fff" stroke="#14100c" strokeWidth="8" />
        {/* oversized cream/gold jacket + white shirt */}
        <path d="M140 300 q120 -55 240 0 l42 245 q-162 38 -324 0 z" fill="#f3dfae" stroke="#14100c" strokeWidth="9" />
        <path d="M215 275 h90 l-45 190 z" fill="#ffffff" stroke="#14100c" strokeWidth="6" />
        <path d="M215 275 l45 70 l-58 120 M305 275 l-45 70 l58 120" fill="none" stroke="#c9a24b" strokeWidth="10" />
        {/* discreet gold chain */}
        <path d="M222 300 q38 42 76 0" fill="none" stroke="#d4af37" strokeWidth="7" strokeLinecap="round" />
        <circle cx="260" cy="338" r="10" fill="#d4af37" stroke="#14100c" strokeWidth="4" />
        {/* arms + hands by pose */}
        {pose === 'cross' ? (
          <>
            <path d="M150 340 q110 70 220 18" fill="none" stroke="#e8cf92" strokeWidth="52" strokeLinecap="round" />
            <path d="M370 340 q-110 78 -220 22" fill="none" stroke="#f3dfae" strokeWidth="52" strokeLinecap="round" />
            {hand(372, 362)}{hand(148, 366, -1)}
          </>
        ) : pose === 'type' ? (
          <>
            <path d="M150 345 q-40 95 45 128" fill="none" stroke="#f3dfae" strokeWidth="50" strokeLinecap="round" />
            <path d="M370 345 q40 95 -45 128" fill="none" stroke="#e8cf92" strokeWidth="50" strokeLinecap="round" />
            {hand(205, 478 + typeL)}{hand(318, 478 + typeR, -1)}
          </>
        ) : (
          <>
            <path d={`M150 345 q${-55 + swing} 95 ${-35 + swing} 150`} fill="none" stroke="#f3dfae" strokeWidth="50" strokeLinecap="round" />
            <path d={`M370 345 q${55 - swing} 95 ${35 - swing} 150`} fill="none" stroke="#e8cf92" strokeWidth="50" strokeLinecap="round" />
            {hand(118 + swing, 508)}{hand(402 - swing, 508, -1)}
          </>
        )}
        {/* amber headphones around neck */}
        <path d="M185 262 q75 62 150 0" fill="none" stroke="#14100c" strokeWidth="16" />
        <rect x="158" y="238" width="46" height="72" rx="20" fill="#f0b23f" stroke="#14100c" strokeWidth="8" />
        <rect x="316" y="238" width="46" height="72" rx="20" fill="#f0b23f" stroke="#14100c" strokeWidth="8" />
        {/* head */}
        <ellipse cx="260" cy="155" rx="105" ry="118" fill="#c98a5e" stroke="#14100c" strokeWidth="9" />
        <ellipse cx="225" cy="185" rx="46" ry="58" fill="#d99a6c" opacity="0.55" />
        {/* messy black hair, raised lock, follow-through */}
        <g transform={`rotate(${hairLag} 260 70)`}>
          <path d="M152 150 q-18 -118 92 -128 q28 -34 52 -8 q92 6 74 122 q-20 -62 -72 -76 q-88 -22 -146 90z" fill="#14100c" />
          <path d="M300 34 q34 -30 58 -12 q-30 6 -44 30z" fill="#14100c" />
        </g>
        {/* eyes + blink, brows, smirk */}
        <g transform={`translate(0 ${150 * (1 - blink)}) scale(1 ${blink})`}>
          <ellipse cx="218" cy="150" rx="17" ry="24" fill="#fff" stroke="#14100c" strokeWidth="5" />
          <ellipse cx="304" cy="150" rx="17" ry="24" fill="#fff" stroke="#14100c" strokeWidth="5" />
          <circle cx="222" cy="154" r="9" fill="#2b1a10" /><circle cx="308" cy="154" r="9" fill="#2b1a10" />
        </g>
        <path d="M196 112 q24 -14 46 -4 M282 106 q24 -10 44 6" fill="none" stroke="#14100c" strokeWidth="9" strokeLinecap="round" />
        <path d="M222 218 q42 26 82 -6" fill="none" stroke="#14100c" strokeWidth="9" strokeLinecap="round" />
      </g>
    </svg>
  );
};
