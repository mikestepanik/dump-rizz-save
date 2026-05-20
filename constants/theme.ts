// Design tokens — retuned to match KTC dashboard
// Source: .claude/skills/design-system/SKILL.md (primary) + DESIGN.md
//
// Token key names are preserved (xs/sm/md/lg/xl/...) so existing components
// pick up the new values without renaming. Visual scale tightens to match
// KTC's dense dashboard aesthetic.

export const colors = {
  // Surfaces — dark with teal/blue undertone
  bg: '#000000',
  surface: '#0c1923',           // dark teal card surface
  surfaceMuted: '#11202d',
  surfaceElevated: '#163344',   // mid teal panel
  surfaceBrand: '#1a7bae',      // KTC brand teal panel (SKILL surface.raised)

  // Borders
  border: '#1d3a4d',
  borderStrong: '#2a5573',

  // Text
  textPrimary: '#e6f4fc',       // SKILL text.primary
  textSecondary: '#a8c1d1',
  textTertiary: '#7c93a3',
  textMuted: '#586876',
  textInverse: '#ffffff',
  textOnBrand: '#ffffff',
  textOnAccent: '#ffffff',

  // Accents — KTC brand blue
  accent: '#007bff',            // SKILL text.tertiary (link/CTA blue)
  accentHover: '#3395ff',
  accentSubtle: 'rgba(0, 123, 255, 0.12)',

  // Semantic
  success: '#3ec27c',
  warning: '#f5b941',
  danger: '#e25d5d',

  // Trends
  trendUp: '#3ec27c',
  trendDown: '#e25d5d',
  trendFlat: '#7c93a3',

  // Position colors
  posQB: '#e25d5d',
  posRB: '#3ec27c',
  posWR: '#3a8ef0',
  posTE: '#f5b941',
  posPick: '#9c6bd7',
} as const;

// Spacing — SKILL scale (denser)
// SKILL: 2/3/4/6/8/10/14/15
export const spacing = {
  xs: 2,
  s: 3,
  sm: 4,
  md: 6,
  base: 8,
  lg: 10,
  xl: 14,
  xxl: 15,
  // composed
  '2xl': 20,
  '3xl': 24,
  '4xl': 32,
  '5xl': 40,
} as const;

// Radius — SKILL tight values (xs=2, sm=3); keep pill for chips/toggles
export const radius = {
  xs: 2,
  sm: 3,
  md: 4,
  lg: 6,
  pill: 50,
} as const;

// Typography — Mulish font family with weight-specific variants.
// SKILL size scale: xs=10, sm=11, md=12, lg=13, xl=14, 2xl=16, 3xl=32
// We add an h3 between 16 and 32 for screen titles.
export const typography = {
  family: {
    light: 'Mulish_300Light',
    regular: 'Mulish_400Regular',
    semibold: 'Mulish_600SemiBold',
    bold: 'Mulish_700Bold',
    heavy: 'Mulish_800ExtraBold',
  },
  size: {
    xs: 10,
    sm: 11,
    md: 12,
    lg: 13,
    xl: 14,
    base: 16,
    h3: 20,
    h2: 24,
    display: 32,
  },
  lineHeight: {
    tight: 14,
    base: 22,
    relaxed: 26,
  },
  weight: {
    light: '300' as const,
    regular: '400' as const,
    semibold: '600' as const,
    bold: '700' as const,
    heavy: '800' as const,
  },
} as const;

// Shadow — SKILL token applied to elevated cards
export const shadow = {
  card: {
    shadowColor: '#52779c',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
} as const;

export const motion = {
  instant: 150,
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
