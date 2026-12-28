import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {bn, COLORS} from '../theme';

export const PopIn: React.FC<{
  at?: number;
  distance?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({at = 0, distance = 20, children, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - at),
    fps,
    config: {damping: 17, stiffness: 130, mass: 0.85},
  });
  const opacity = interpolate(frame - at, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${interpolate(p, [0, 1], [distance, 0])}px) scale(${interpolate(p, [0, 1], [0.95, 1])})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const TypedLine: React.FC<{
  text: string;
  start: number;
  speed?: number;
  style?: React.CSSProperties;
  caretColor?: string;
}> = ({text, start, speed = 0.65, style, caretColor = COLORS.yellow}) => {
  const frame = useCurrentFrame();
  const count = Math.min(text.length, Math.floor(Math.max(0, frame - start) * speed));
  const caret = Math.floor(frame / 9) % 2 === 0;
  return (
    <span style={style}>
      {text.slice(0, count)}
      {caret && (
        <span
          style={{
            display: 'inline-block',
            width: 3,
            height: '0.9em',
            backgroundColor: caretColor,
            marginLeft: 3,
            verticalAlign: 'middle',
          }}
        />
      )}
    </span>
  );
};

export const CheckIcon: React.FC<{at?: number; size?: number; color?: string}> = ({
  at = 0,
  size = 42,
  color = COLORS.green,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="16" fill={`${color}24`} stroke={color} strokeWidth="2.8" opacity={Math.min(1, p * 1.4)} />
      <path
        d="M11 18.5L16 23.5L25.5 13.5"
        stroke={color}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="32"
        strokeDashoffset={interpolate(p, [0, 1], [32, 0])}
      />
    </svg>
  );
};

export const CrossIcon: React.FC<{at?: number; size?: number; color?: string}> = ({
  at = 0,
  size = 42,
  color = COLORS.red,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="16" fill={`${color}24`} stroke={color} strokeWidth="2.8" opacity={Math.min(1, p * 1.4)} />
      <path
        d="M12.5 12.5L23.5 23.5M23.5 12.5L12.5 23.5"
        stroke={color}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeDasharray="34"
        strokeDashoffset={interpolate(p, [0, 1], [34, 0])}
      />
    </svg>
  );
};

export const WarningTriangle: React.FC<{size?: number; color?: string}> = ({
  size = 64,
  color = COLORS.red,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M32 8L58 54H6L32 8Z" fill={`${color}28`} stroke={color} strokeWidth="4" strokeLinejoin="round" />
    <line x1="32" y1="24" x2="32" y2="39" stroke={color} strokeWidth="5" strokeLinecap="round" />
    <circle cx="32" cy="46" r="3" fill={color} />
  </svg>
);

export const AnimatedGraph: React.FC<{
  width: number;
  height: number;
  points: Array<[number, number]>;
  color: string;
  start?: number;
  duration?: number;
}> = ({width, height, points, color, start = 0, duration = 42}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const d = points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x * width} ${y * height}`)
    .join(' ');
  const len = 1400;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      {[0.25, 0.5, 0.75].map((r) => (
        <line
          key={r}
          x1="0"
          y1={height * r}
          x2={width}
          y2={height * r}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="2"
        />
      ))}
      <path
        d={d}
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - progress)}
      />
    </svg>
  );
};

export const CursorClick: React.FC<{x: number; y: number; clickAt: number}> = ({x, y, clickAt}) => {
  const frame = useCurrentFrame();
  if (frame < clickAt - 18 || frame > clickAt + 20) return null;
  const move = interpolate(frame, [clickAt - 18, clickAt], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cx = x + (1 - move) * 80;
  const cy = y + (1 - move) * 60;
  const ripple = frame >= clickAt ? interpolate(frame - clickAt, [0, 18], [16, 86], {extrapolateRight: 'clamp'}) : 0;

  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none'}}>
      {frame >= clickAt && (
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: ripple,
            height: ripple,
            borderRadius: '50%',
            border: `4px solid ${COLORS.yellow}`,
            transform: 'translate(-50%, -50%)',
            opacity: interpolate(frame - clickAt, [0, 18], [0.95, 0], {extrapolateRight: 'clamp'}),
          }}
        />
      )}
      <svg
        width="34"
        height="34"
        viewBox="0 0 28 28"
        style={{position: 'absolute', left: cx, top: cy, transform: 'translate(-4px, -4px)'}}
      >
        <path d="M3 2 L24 14 L14 16 L11 25 Z" fill="#fff" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

export const ViewerDot: React.FC<{color?: string; size?: number}> = ({color = COLORS.blueBright, size = 28}) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="9" r="5" fill={color} />
    <path d="M4 25C4 19.5 8.5 16 14 16C19.5 16 24 19.5 24 25" fill={color} />
  </svg>
);

export const TagPill: React.FC<{text: string; color?: string; bg?: string; size?: number}> = ({
  text,
  color = COLORS.white,
  bg = COLORS.bgCardAlt,
  size = 28,
}) => (
  <div
    style={{
      padding: '10px 24px',
      borderRadius: 999,
      backgroundColor: bg,
      border: `2px solid ${color}66`,
      ...bn,
      fontSize: size,
      color,
      whiteSpace: 'nowrap',
    }}
  >
    {text}
  </div>
);
