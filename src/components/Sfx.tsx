import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';

/**
 * Boosted SFX wrapper — scales quiet per-scene volumes up so every
 * whoosh, pop, click, tick and warning is clearly audible under narration.
 */
const SFX_BOOST = 2.6;
const boost = (v: number) => Math.min(0.85, Number((v * SFX_BOOST).toFixed(2)));

export const SfxWhoosh: React.FC<{at?: number; volume?: number}> = ({at = 0, volume = 0.14}) => (
  <Sequence from={at} durationInFrames={12} layout="none">
    <Audio src={staticFile('sfx/whoosh.wav')} volume={boost(volume)} />
  </Sequence>
);

export const SfxPop: React.FC<{at: number; volume?: number}> = ({at, volume = 0.15}) => (
  <Sequence from={at} durationInFrames={8} layout="none">
    <Audio src={staticFile('sfx/pop.wav')} volume={boost(volume)} />
  </Sequence>
);

export const SfxClick: React.FC<{at: number; volume?: number}> = ({at, volume = 0.17}) => (
  <Sequence from={at} durationInFrames={6} layout="none">
    <Audio src={staticFile('sfx/click.wav')} volume={boost(volume)} />
  </Sequence>
);

export const SfxTick: React.FC<{at: number; volume?: number}> = ({at, volume = 0.14}) => (
  <Sequence from={at} durationInFrames={6} layout="none">
    <Audio src={staticFile('sfx/tick.wav')} volume={boost(volume)} />
  </Sequence>
);

export const SfxWarning: React.FC<{at: number; volume?: number}> = ({at, volume = 0.16}) => (
  <Sequence from={at} durationInFrames={16} layout="none">
    <Audio src={staticFile('sfx/warning.wav')} volume={boost(volume)} />
  </Sequence>
);
