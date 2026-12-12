import React from 'react';
import {Composition, Still} from 'remotion';
import {Post, PostProps} from './Post';
import post from '../data/post.json';
import {Reel, ReelProps, totalFrames, FPS} from './Reel';
import demo from '../data/reel.json';

export const Root: React.FC = () => (
  <>
  <Still id="Post" component={Post} width={1080} height={1350} defaultProps={post as PostProps} />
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
  </>
);
