export const colors = {
  // Core surface colors from default CSS theme
  background: '#ffffff',
  foreground: '#2d2d2d',
  card: '#ffffff',
  cardForeground: '#2d2d2d',
  popover: '#ffffff',
  popoverForeground: '#2d2d2d',

  // Primary and accent palette
  primary: '#030213',
  primaryForeground: '#ffffff',
  secondary: '#f3f4f8',
  secondaryForeground: '#030213',
  muted: '#ececf0',
  mutedForeground: '#717182',
  accent: '#e9ebef',
  accentForeground: '#030213',
  destructive: '#d4183d',
  destructiveForeground: '#ffffff',

  // Input and border colors
  border: 'rgba(0, 0, 0, 0.1)',
  input: 'transparent',
  inputBackground: '#f3f3f5',
  switchBackground: '#cbced4',
  ring: '#a9a9a9',

  // Chart palette approximations from CSS theme
  chart1: '#5a7fb2',
  chart2: '#4f82c4',
  chart3: '#6f7abf',
  chart4: '#edf2c7',
  chart5: '#f5e580',

  // Sidebar / navigation palette
  sidebar: '#ffffff',
  sidebarForeground: '#2d2d2d',
  sidebarPrimary: '#030213',
  sidebarPrimaryForeground: '#ffffff',
  sidebarAccent: '#f4f4f6',
  sidebarAccentForeground: '#2d2d2d',
  sidebarBorder: '#ebecf0',
  sidebarRing: '#a9a9a9',

  // Design-system tokens from web design-system/tokens.ts.
  // Phase 3B: the 3-stop gradientStart/Middle/End (#F7FAFC/#E8F4FC/#D9F2FF)
  // previously here has been removed — TRADIEProducerFlowPrototypeRefined.tsx
  // (the authoritative source for these components) defines only a 2-stop
  // background gradient (#F7FAFC -> #D9F2FF, see `gradients.bg` below).
  // The 3-stop version does exist in src/app/design-system/tokens.ts, but
  // that is a different, broader token file, not this specific source —
  // keeping it here risked a future screen reaching for the wrong one.
  // Phase 3B: reconciled to TRADIEProducerFlowPrototypeRefined.tsx's exact
  // `T.gold`/`T.goldDark` (source, not the broader design-system default).
  accentGold: '#F4D03F',
  accentGoldDark: '#F39C12',
  accentGoldLight: '#FFE55C',
  bluePrimary: '#003E6D',
  blueLight: '#0066B2',
  blueDark: '#002847',
  textPrimary: '#191919',
  textSecondary: '#5A6B7A',
  textMuted: '#8B9AA8',
  textDisabled: '#C4CDD5',
  textInverse: '#FFFFFF',
  statusSuccess: '#27AE60',
  statusSuccessLight: '#6FCF97',
  statusWarning: '#E2B93B',
  statusWarningLight: '#F2C94C',
  statusError: '#E74C3C',
  statusErrorLight: '#EB5757',
  statusInfo: '#2F80ED',
  statusInfoLight: '#56CCF2',
  surfacePrimary: '#FFFFFF',
  surfaceSecondary: '#F8FAFB',
  surfaceTertiary: '#EEF2F6',
  surfaceOverlay: 'rgba(0, 0, 0, 0.5)',
  borderLight: 'rgba(0, 62, 109, 0.1)',
  borderDefault: 'rgba(0, 62, 109, 0.2)',
  borderDark: 'rgba(0, 62, 109, 0.3)',
  borderGold: '#F4D03F',
  shadowSm: 'rgba(0, 0, 0, 0.05)',
  shadowMd: 'rgba(0, 0, 0, 0.10)',
  shadowLg: 'rgba(0, 0, 0, 0.15)',
  shadowXl: 'rgba(0, 0, 0, 0.20)',
  shadow2xl: 'rgba(0, 0, 0, 0.25)',
  shadowGold: 'rgba(244, 208, 63, 0.3)',
  shadowGoldLg: 'rgba(244, 208, 63, 0.4)',
} as const;

// Phase 3B: additional tokens required for TRADIEProducerFlowPrototypeRefined
// (ProducerFlow) component fidelity — not covered by the base palette above,
// sourced directly from that file's local `T` object.
export const flowColors = {
  purple: '#8B5CF6',
  grayDark: '#4A4A4A',
  grayMid: '#9CA3AF',
  grayLight: '#E5E7EB',
  grayBg: '#F5F5F5',
} as const;

// RN has no CSS linear-gradient equivalent without an added dependency
// (react-native-linear-gradient / expo-linear-gradient — not installed,
// pending approval). These stop-arrays are ready for such a library;
// components currently fall back to the first stop as a flat color.
export const gradients = {
  bg: { colors: ['#F7FAFC', '#D9F2FF'] as [string, string] },
  gold: { colors: ['#F4D03F', '#F39C12'] as [string, string] },
  blue: { colors: ['#003E6D', '#0066B3'] as [string, string] },
  green: { colors: ['#27AE60', '#2ECC71'] as [string, string] },
} as const;

export const typography = {
  fonts: {
    heading: 'Playfair Display',
    subheading: 'Poppins',
    body: 'Inter',
    label: 'Montserrat',
    caption: 'Lato',
    mono: 'Courier New',
  },
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    md: 18,
    lg: 20,
    xl: 24,
    '2xl': 28,
    '3xl': 32,
    '4xl': 36,
    '5xl': 48,
  },
  weights: {
    light: '300' as const,
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  lineHeights: {
    tight: 1.2,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
  letterSpacing: {
    tighter: -0.05,
    tight: -0.025,
    normal: 0,
    wide: 0.025,
    wider: 0.05,
    widest: 0.1,
  },
  styles: {
    h1: {
      fontFamily: 'Playfair Display',
      fontSize: 36,
      fontWeight: '700' as const,
      lineHeight: 1.2,
      letterSpacing: 0.5,
    },
    h2: {
      fontFamily: 'Poppins',
      fontSize: 28,
      fontWeight: '600' as const,
      lineHeight: 1.3,
      letterSpacing: 0.3,
    },
    h3: {
      fontFamily: 'Poppins',
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 1.4,
      letterSpacing: 0.2,
    },
    body: {
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    bodyLarge: {
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: '400' as const,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    bodySmall: {
      fontFamily: 'Inter',
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    label: {
      fontFamily: 'Montserrat',
      fontSize: 14,
      fontWeight: '600' as const,
      lineHeight: 1.4,
      letterSpacing: 0.5,
    },
    caption: {
      fontFamily: 'Lato',
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 1.4,
      letterSpacing: 0.3,
    },
    button: {
      fontFamily: 'Montserrat',
      fontSize: 16,
      fontWeight: '700' as const,
      lineHeight: 1,
      letterSpacing: 0.5,
    },
  },
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
  32: 128,
} as const;

export const radius = {
  none: 0,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
} as const;

export const shadows = {
  none: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.10,
    shadowRadius: 15,
    elevation: 6,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.10,
    shadowRadius: 25,
    elevation: 8,
  },
  '2xl': {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 25 },
    shadowOpacity: 0.25,
    shadowRadius: 50,
    elevation: 12,
  },
  gold: {
    shadowColor: '#F4D03F',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 10,
  },
};

export const breakpoints = {
  mobile: 320,
  mobileLg: 480,
  tablet: 768,
  tabletLg: 1024,
  desktop: 1280,
  desktopLg: 1440,
  wide: 1920,
} as const;

export const theme = {
  colors,
  flowColors,
  gradients,
  typography,
  spacing,
  radius,
  shadows,
  breakpoints,
};
