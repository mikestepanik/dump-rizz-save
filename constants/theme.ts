export const colors = {
  // surfaces
  bg: '#000000',
  surface: '#0e1014',
  surfaceMuted: '#22242a',
  surfaceElevated: '#16181d',
  border: '#2a2d35',
  borderStrong: '#3a3e48',

  // text
  textPrimary: '#99c3ff',
  textSecondary: '#e8e8e8',
  textTertiary: '#bfbfbf',
  textInverse: '#c58af9',
  textMuted: '#7a7f8a',

  // accents
  accent: '#99c3ff',
  accentSecondary: '#c58af9',

  // semantic
  success: '#4ade80',
  warning: '#fbbf24',
  danger: '#f87171',
  trendUp: '#4ade80',
  trendDown: '#f87171',
  trendFlat: '#bfbfbf',

  // position colors
  posQB: '#ef4444',
  posRB: '#22c55e',
  posWR: '#3b82f6',
  posTE: '#f59e0b',
  posPick: '#a855f7',
} as const;

export const spacing = {
  xs: 3,
  s: 4,
  sm: 5,
  md: 6,
  base: 8,
  lg: 11,
  xl: 12,
  xxl: 13,
  // composed
  '2xl': 16,
  '3xl': 20,
  '4xl': 24,
  '5xl': 32,
} as const;

export const radius = {
  xs: 2,
  sm: 6,
  md: 10,
  lg: 14,
  pill: 50,
} as const;

export const typography = {
  family: 'System',
  size: {
    xs: 11,
    sm: 13,
    base: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 28,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    heavy: '800' as const,
  },
} as const;

export const positionColor = (pos: string): string => {
  switch (pos) {
    case 'QB':
      return colors.posQB;
    case 'RB':
      return colors.posRB;
    case 'WR':
      return colors.posWR;
    case 'TE':
      return colors.posTE;
    case 'PICK':
      return colors.posPick;
    default:
      return colors.surfaceMuted;
  }
};
