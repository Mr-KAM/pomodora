import { TextStyle } from 'react-native';

/**
 * PomodoroUI Typography System
 * 
 * Titles: Bold weight
 * Body: Regular weight
 * Secondary text: Gray color
 */

const fontWeights = {
  regular: '400' as TextStyle['fontWeight'],
  medium: '500' as TextStyle['fontWeight'],
  semibold: '600' as TextStyle['fontWeight'],
  bold: '700' as TextStyle['fontWeight'],
};

export const typography = {
  // Display - Large numbers like timer
  displayLarge: {
    fontSize: 64,
    fontWeight: fontWeights.bold,
    lineHeight: 72,
  } as TextStyle,
  
  displayMedium: {
    fontSize: 48,
    fontWeight: fontWeights.bold,
    lineHeight: 56,
  } as TextStyle,

  displaySmall: {
    fontSize: 36,
    fontWeight: fontWeights.bold,
    lineHeight: 44,
  } as TextStyle,

  // Headings
  h1: {
    fontSize: 28,
    fontWeight: fontWeights.bold,
    lineHeight: 36,
  } as TextStyle,

  h2: {
    fontSize: 24,
    fontWeight: fontWeights.bold,
    lineHeight: 32,
  } as TextStyle,

  h3: {
    fontSize: 20,
    fontWeight: fontWeights.bold,
    lineHeight: 28,
  } as TextStyle,

  h4: {
    fontSize: 18,
    fontWeight: fontWeights.semibold,
    lineHeight: 24,
  } as TextStyle,

  // Body text
  bodyLarge: {
    fontSize: 16,
    fontWeight: fontWeights.regular,
    lineHeight: 24,
  } as TextStyle,

  bodyMedium: {
    fontSize: 14,
    fontWeight: fontWeights.regular,
    lineHeight: 20,
  } as TextStyle,

  bodySmall: {
    fontSize: 12,
    fontWeight: fontWeights.regular,
    lineHeight: 16,
  } as TextStyle,

  // Labels
  labelLarge: {
    fontSize: 16,
    fontWeight: fontWeights.medium,
    lineHeight: 24,
  } as TextStyle,

  labelMedium: {
    fontSize: 14,
    fontWeight: fontWeights.medium,
    lineHeight: 20,
  } as TextStyle,

  labelSmall: {
    fontSize: 12,
    fontWeight: fontWeights.medium,
    lineHeight: 16,
  } as TextStyle,

  // Caption / helper text
  caption: {
    fontSize: 11,
    fontWeight: fontWeights.regular,
    lineHeight: 14,
  } as TextStyle,

  // Button text
  button: {
    fontSize: 16,
    fontWeight: fontWeights.semibold,
    lineHeight: 24,
  } as TextStyle,

  buttonSmall: {
    fontSize: 14,
    fontWeight: fontWeights.semibold,
    lineHeight: 20,
  } as TextStyle,

  // Chip text
  chip: {
    fontSize: 13,
    fontWeight: fontWeights.medium,
    lineHeight: 18,
  } as TextStyle,

  // Tab bar
  tabLabel: {
    fontSize: 11,
    fontWeight: fontWeights.medium,
    lineHeight: 14,
  } as TextStyle,
} as const;

export type TypographyName = keyof typeof typography;
