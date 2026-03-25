// src/constants/theme.js
export const COLORS = {
  primary: '#1A3C2E',       // Deep forest green
  primaryLight: '#2E6B4F',
  accent: '#F5A623',        // Amber/golden
  accentLight: '#FFD080',
  background: '#F5F0E8',    // Warm parchment
  surface: '#FFFFFF',
  surfaceAlt: '#EAE4D6',
  danger: '#D64045',
  warning: '#F5A623',
  success: '#3A9A5C',
  info: '#2E86AB',
  textPrimary: '#1A1A1A',
  textSecondary: '#5A5A5A',
  textLight: '#9A9A9A',
  border: '#D9D3C5',
  white: '#FFFFFF',
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 20,
  full: 999,
};

export const SHADOWS = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  strong: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
};
