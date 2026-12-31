// ─── G-Tech Semantic Theme Tokens ─────────────────────────────────────────────

export const themeColors = {
  dark: {
    background: '#08080a',
    onBackground: '#f3f0e8',
    surface: '#08080a',
    onSurface: '#f3f0e8',
    surfaceVariant: '#1b1b20',
    onSurfaceVariant: '#b5b0aa',
    surfaceContainerLowest: '#101014',
    surfaceContainerLow: '#141418',
    surfaceContainer: '#1a1a1f',
    surfaceContainerHigh: '#222228',
    surfaceContainerHighest: '#2c2c34',
    primary: '#08080a',
    onPrimary: '#f3f0e8',
    primaryContainer: '#101014',
    onPrimaryContainer: '#69dcff',
    secondary: '#69dcff',
    onSecondary: '#07131a',
    secondaryContainer: '#9d63ff',
    onSecondaryContainer: '#ffffff',
    border: '#41414a',
    borderSubtle: '#303038',
    error: '#ff7a72',
    onError: '#250606',
    errorContainer: '#521a18',
    onErrorContainer: '#ffd3d0',
    success: '#32d583',
    onSuccess: '#052e16',
    successContainer: '#123c26',
    onSuccessContainer: '#b9f7d1',
  },
} as const;

export const colors = themeColors;

export const typography = {
  fontFamily: {
    headline: 'Instrument Serif',
    body: 'Outfit',
    label: 'Outfit',
  },
  fontSize: {
    displayLg: '72px',
    displayLgMobile: '42px',
    headlineMd: '40px',
    headlineSm: '24px',
    bodyLg: '18px',
    bodyMd: '16px',
    labelMd: '12px',
  },
  fontWeight: {
    regular: '400',
    semiBold: '600',
    bold: '700',
    extraBold: '800',
  },
  lineHeight: {
    displayLg: '76px',
    headlineMd: '46px',
    headlineSm: '32px',
    bodyLg: '28px',
    bodyMd: '24px',
    labelMd: '16px',
  },
  letterSpacing: {
    tight: '-0.04em',
    normal: '0',
    wide: '0.16em',
  },
} as const;

export const spacing = {
  containerMax: '1280px',
  gutter: '24px',
  marginMobile: '20px',
  marginDesktop: '48px',
  stackSm: '8px',
  stackMd: '16px',
  stackLg: '32px',
  sectionPadding: '96px',
} as const;

export const borderRadius = {
  sm: '0.25rem',
  DEFAULT: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.5rem',
  full: '9999px',
} as const;
