import { Composition } from 'remotion';
import { FullVideo } from './FullVideo.js';

export const Root = () => {
  return (
    <Composition
      id="FullVideo"
      component={FullVideo}
      durationInFrames={28 * 30}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
