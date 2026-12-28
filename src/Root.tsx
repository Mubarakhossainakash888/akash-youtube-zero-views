import React, {useEffect, useState} from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Loop,
  Sequence,
  continueRender,
  delayRender,
  staticFile,
} from 'remotion';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './theme';
import {SCENES} from './timeline';
import {Scene01Hook, Scene02Impressions, Scene03CtrThumbnail, Scene04First10s} from './scenes/Part1Scenes';
import {
  Scene05Retention,
  Scene06TrafficSource,
  Scene07InternalFunnel,
  Scene08ShortsFunnel,
} from './scenes/Part2Scenes';
import {
  Scene09WhenToChange,
  Scene10System,
  Scene11Checklist,
  Scene12Ending,
} from './scenes/Part3Scenes';

const useBengaliFont = () => {
  const [handle] = useState(() => delayRender('Load Hind Siliguri font'));

  useEffect(() => {
    const font = new FontFace(
      'Hind Siliguri',
      `url(${staticFile('fonts/HindSiliguri-Bold.ttf')})`,
      {weight: '700', style: 'normal'}
    );
    font
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
        continueRender(handle);
      })
      .catch(() => {
        continueRender(handle);
      });
  }, [handle]);
};

export const YouTubeZeroViewsVideo: React.FC = () => {
  useBengaliFont();

  return (
    <AbsoluteFill style={{backgroundColor: '#050812'}}>
      {/* Master Bengali narration voiceover (393.10s = 11793 frames @ 30fps) */}
      <Audio src={staticFile('audio/voiceover.mp3')} volume={1} />

      {/* Soft ambient background music loop (~3.5% volume — very subtle under voiceover) */}
      <Loop durationInFrames={480}>
        <Audio src={staticFile('audio/bg-music.wav')} volume={0.035} />
      </Loop>

      <Sequence from={SCENES['01-hook'].start} durationInFrames={SCENES['01-hook'].duration}>
        <Scene01Hook />
      </Sequence>
      <Sequence from={SCENES['02-impressions'].start} durationInFrames={SCENES['02-impressions'].duration}>
        <Scene02Impressions />
      </Sequence>
      <Sequence from={SCENES['03-ctr-thumbnail'].start} durationInFrames={SCENES['03-ctr-thumbnail'].duration}>
        <Scene03CtrThumbnail />
      </Sequence>
      <Sequence from={SCENES['04-first-10s'].start} durationInFrames={SCENES['04-first-10s'].duration}>
        <Scene04First10s />
      </Sequence>
      <Sequence from={SCENES['05-retention'].start} durationInFrames={SCENES['05-retention'].duration}>
        <Scene05Retention />
      </Sequence>
      <Sequence from={SCENES['06-traffic-source'].start} durationInFrames={SCENES['06-traffic-source'].duration}>
        <Scene06TrafficSource />
      </Sequence>
      <Sequence from={SCENES['07-internal-funnel'].start} durationInFrames={SCENES['07-internal-funnel'].duration}>
        <Scene07InternalFunnel />
      </Sequence>
      <Sequence from={SCENES['08-shorts-funnel'].start} durationInFrames={SCENES['08-shorts-funnel'].duration}>
        <Scene08ShortsFunnel />
      </Sequence>
      <Sequence from={SCENES['09-when-to-change'].start} durationInFrames={SCENES['09-when-to-change'].duration}>
        <Scene09WhenToChange />
      </Sequence>
      <Sequence from={SCENES['10-system'].start} durationInFrames={SCENES['10-system'].duration}>
        <Scene10System />
      </Sequence>
      <Sequence from={SCENES['11-checklist'].start} durationInFrames={SCENES['11-checklist'].duration}>
        <Scene11Checklist />
      </Sequence>
      <Sequence from={SCENES['12-ending'].start} durationInFrames={SCENES['12-ending'].duration}>
        <Scene12Ending />
      </Sequence>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="YouTubeZeroViews"
      component={YouTubeZeroViewsVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
