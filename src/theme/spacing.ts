/**
 * PomodoroUI Spacing System
 * 
 * Based on 4px grid system for consistent spacing
 */

export const spacing = {
  // Base units
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,

  // Semantic spacing
  screenPadding: 16,
  cardPadding: 16,
  sectionGap: 24,
  itemGap: 12,
  chipGap: 8,
  iconGap: 8,

  // Border radius
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 20,
  radiusFull: 9999,

  // Specific component sizing
  headerHeight: 56,
  tabBarHeight: 60,
  buttonHeight: 48,
  buttonHeightSm: 36,
  chipHeight: 32,
  toggleWidth: 50,
  toggleHeight: 28,
  fabSize: 56,
  iconSizeSm: 16,
  iconSizeMd: 20,
  iconSizeLg: 24,
  iconSizeXl: 32,
} as const;

export type SpacingName = keyof typeof spacing;
