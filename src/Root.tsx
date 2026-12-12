import React from 'react';
import {Composition} from 'remotion';
import {Reel, ReelProps, totalFrames, FPS} from './Reel';
import demo from '../data/reel.json';

export const Root: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={totalFrames(demo as ReelProps)}
    defaultProps={demo as ReelProps}
    calculateMetadata={({props}) => ({durationInFrames: totalFrames(props as ReelProps)})}
  />
);
