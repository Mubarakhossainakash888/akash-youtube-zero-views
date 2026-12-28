import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {bn, COLORS} from '../theme';
import {SfxWhoosh} from './Sfx';

interface SceneShellProps {
  children: React.ReactNode;
  badge?: string;
  accent?: string;
  silentEnter?: boolean;
}

export const SceneShell: React.FC<SceneShellProps> = ({
  children,
  badge,
  accent = COLORS.blue,
  silentEnter = false,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 10), durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 22% 16%, #13224a 0%, ${COLORS.bgBase} 54%, ${COLORS.bgDeep} 100%)`,
        overflow: 'hidden',
      }}
    >
      {!silentEnter && <SfxWhoosh at={0} volume={0.13} />}

      {/* Lightweight static grid (zero per-frame blur cost) */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(96,165,250,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.05) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Top accent glow */}
      <div
        style={{
          position: 'absolute',
          top: -180,
          left: -140,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}24 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>

      {/* Step badge (top-left) */}
      {badge && (
        <div
          style={{
            position: 'absolute',
            top: 34,
            left: 52,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 26px',
            borderRadius: 999,
            backgroundColor: 'rgba(9, 17, 36, 0.92)',
            border: `2px solid ${accent}88`,
            opacity,
          }}
        >
          <div style={{width: 12, height: 12, borderRadius: '50%', backgroundColor: accent}} />
          <span style={{...bn, fontSize: 28, color: COLORS.white, lineHeight: 1.15}}>{badge}</span>
        </div>
      )}

      {/* Watermark top-right — visible throughout, ~85% opacity, subtle dark outline */}
      <div
        style={{
          position: 'absolute',
          top: 36,
          right: 48,
          ...bn,
          fontSize: 24,
          color: 'rgba(255, 255, 255, 0.85)',
          textShadow: '0 2px 6px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.95)',
          lineHeight: 1.2,
          pointerEvents: 'none',
        }}
      >
        Mubarak Hossain Akash
      </div>
    </AbsoluteFill>
  );
};
