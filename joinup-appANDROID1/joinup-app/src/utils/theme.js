// JoinUp App Theme - Vibrant, Community-Focused Design
// Using a warm, energetic palette that evokes togetherness and excitement

export const Colors = {
  // Primary palette - Warm sunset orange
  primary: '#FF6B35',
  primaryDark: '#E85A2A',
  primaryLight: '#FF8F66',
  primaryMuted: '#FFD4C4',
  
  // Secondary palette - Deep teal for contrast
  secondary: '#004E64',
  secondaryLight: '#0A7A8F',
  secondaryMuted: '#B8D8E0',
  
  // Accent colors
  accent: '#9B5DE5',
  accentLight: '#C49EF2',
  success: '#00C49A',
  warning: '#FFB800',
  error: '#FF4757',
  
  // Neutrals - Warm gray tones
  white: '#FFFFFF',
  offWhite: '#FAFAFA',
  gray50: '#F7F5F3',
  gray100: '#EDE9E4',
  gray200: '#DDD6CC',
  gray300: '#C4B9AB',
  gray400: '#9A8D7F',
  gray500: '#6B5F54',
  gray600: '#4A423B',
  gray700: '#332E29',
  gray800: '#1F1C19',
  black: '#0D0B0A',
  
  // Semantic colors
  background: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  text: '#1F1C19',
  textSecondary: '#6B5F54',
  textMuted: '#9A8D7F',
  textInverse: '#FFFFFF',
  border: '#EDE9E4',
  divider: '#EDE9E4',
  
  // Category colors
  categoryMusic: '#FF6B6B',
  categorySports: '#4ECDC4',
  categoryFood: '#FFE66D',
  categoryArt: '#C44DFF',
  categoryTech: '#00B4D8',
  categorySocial: '#FF8C42',
  categoryOutdoors: '#95D5B2',
  categoryEducation: '#7B68EE',
};

export const Fonts = {
  // Using system fonts with fallbacks for React Native
  // In production, you'd load custom fonts via expo-font
  heading: {
    fontFamily: 'System',
    fontWeight: '700',
  },
  subheading: {
    fontFamily: 'System',
    fontWeight: '600',
  },
  body: {
    fontFamily: 'System',
    fontWeight: '400',
  },
  bodyMedium: {
    fontFamily: 'System',
    fontWeight: '500',
  },
  caption: {
    fontFamily: 'System',
    fontWeight: '400',
  },
};

export const Typography = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    ...Fonts.heading,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 26,
    lineHeight: 34,
    ...Fonts.heading,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 22,
    lineHeight: 28,
    ...Fonts.subheading,
  },
  h4: {
    fontSize: 18,
    lineHeight: 24,
    ...Fonts.subheading,
  },
  bodyLarge: {
    fontSize: 17,
    lineHeight: 26,
    ...Fonts.body,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    ...Fonts.body,
  },
  bodyMedium: {
    fontSize: 15,
    lineHeight: 22,
    ...Fonts.bodyMedium,
  },
  small: {
    fontSize: 13,
    lineHeight: 18,
    ...Fonts.body,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    ...Fonts.caption,
  },
  button: {
    fontSize: 16,
    lineHeight: 20,
    ...Fonts.subheading,
    letterSpacing: 0.3,
  },
  tabLabel: {
    fontSize: 11,
    lineHeight: 14,
    ...Fonts.bodyMedium,
  },
};

export const Spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
  },
};

export default {
  Colors,
  Fonts,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
};
