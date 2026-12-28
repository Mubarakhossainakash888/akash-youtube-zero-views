import type {CSSProperties} from 'react';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = 11793; // 393.100s @ 30fps (matches voiceover.mp3 exactly)

export const COLORS = {
  bgDeep: '#050812',
  bgBase: '#091124',
  bgCard: '#101b36',
  bgCardAlt: '#142244',
  blue: '#3b82f6',
  blueBright: '#60a5fa',
  blueGlow: 'rgba(59, 130, 246, 0.22)',
  borderBlue: 'rgba(96, 165, 250, 0.28)',
  borderSoft: 'rgba(255, 255, 255, 0.12)',
  white: '#f8fafc',
  textMuted: '#cbd5e1',
  textDim: '#94a3b8',
  yellow: '#facc15',
  yellowSoft: 'rgba(250, 204, 21, 0.14)',
  red: '#ef4444',
  redBright: '#f87171',
  redSoft: 'rgba(239, 68, 68, 0.16)',
  green: '#22c55e',
  greenDark: '#16a34a',
  greenSoft: 'rgba(34, 197, 94, 0.15)',
} as const;

export const FONT_FAMILY = "'Hind Siliguri', sans-serif";

/**
 * Conjunct-safe Bengali text style helper.
 * Never change letterSpacing for Bengali so যুক্তাক্ষর stay unbroken.
 */
export const bn: CSSProperties = {
  fontFamily: FONT_FAMILY,
  fontWeight: 700,
  letterSpacing: 'normal',
  fontVariantLigatures: 'common-ligatures contextual',
  fontFeatureSettings: '"liga" 1, "clig" 1, "kern" 1',
  WebkitFontSmoothing: 'antialiased',
};
