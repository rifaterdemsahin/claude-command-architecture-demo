import React from 'react';
import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { Scene1 } from './Scene1.js';
import { Scene2 } from './Scene2.js';
import { Scene3 } from './Scene3.js';
import { Scene4 } from './Scene4.js';

export const FullVideo = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0e17' }}>
      <Sequence from={0} durationInFrames={6 * fps}>
        <Scene1 />
      </Sequence>
      <Sequence from={6 * fps} durationInFrames={7 * fps}>
        <Scene2 />
      </Sequence>
      <Sequence from={13 * fps} durationInFrames={8 * fps}>
        <Scene3 />
      </Sequence>
      <Sequence from={21 * fps} durationInFrames={7 * fps}>
        <Scene4 />
      </Sequence>
    </AbsoluteFill>
  );
};
