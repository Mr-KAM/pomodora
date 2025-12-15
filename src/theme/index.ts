/**
 * PomodoroUI Theme
 * 
 * Centralized theme exports for consistent styling across the app
 */

export { colors, type ColorName } from './colors';
export { spacing, type SpacingName } from './spacing';
export { typography, type TypographyName } from './typography';
export { shadows, type ShadowName } from './shadows';

// Theme object for context usage
export const theme = {
  colors: require('./colors').colors,
  spacing: require('./spacing').spacing,
  typography: require('./typography').typography,
  shadows: require('./shadows').shadows,
};

export type Theme = typeof theme;
