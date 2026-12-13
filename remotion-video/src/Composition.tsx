import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Act1} from './Scenes/Act1';
import {Act2} from './Scenes/Act2';
import {Act3} from './Scenes/Act3';

/** 30s silent cartoon: 900 frames @30fps. Act1 0-10s, Act2 10-20s, Act3 20-30s. */
export const ZamoraVideo: React.FC = () => (
  <AbsoluteFill style={{background: '#070605'}}>
    <Sequence from={0} durationInFrames={300}><Act1 /></Sequence>
    <Sequence from={300} durationInFrames={300}><Act2 /></Sequence>
    <Sequence from={600} durationInFrames={300}><Act3 /></Sequence>
  </AbsoluteFill>
);
