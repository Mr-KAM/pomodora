/**
 * PomodoroUI Color Palette
 * 
 * Primary: Blue medium for AppBar and primary buttons
 * Accent: Orange for FAB "Start"
 * Background: Very light gray
 * Cards: White with slight shadow
 */

export const colors = {
  // Primary colors
  primary: '#5B9BD5',
  primaryDark: '#4A8BC5',
  primaryLight: '#7BB5E5',

  // Accent colors
  accent: '#FF7F50',
  accentDark: '#E56A3E',
  accentLight: '#FF9B75',

  // Background colors
  background: '#F5F6F8',
  surface: '#FFFFFF',
  surfaceSecondary: '#FAFBFC',

  // Text colors
  textPrimary: '#1A1A1A',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textOnPrimary: '#FFFFFF',
  textOnAccent: '#FFFFFF',

  // Status colors
  success: '#22C55E',
  successLight: '#DCFCE7',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  info: '#3B82F6',
  infoLight: '#DBEAFE',

  // Category colors
  categoryWork: '#5B9BD5',
  categoryWorkBg: '#E8F4FD',
  categoryStudy: '#A855F7',
  categoryStudyBg: '#F3E8FF',
  categorySport: '#22C55E',
  categorySportBg: '#DCFCE7',
  categoryOther: '#F59E0B',
  categoryOtherBg: '#FEF3C7',

  // Chart colors
  chartBlue: '#5B9BD5',
  chartPurple: '#A855F7',
  chartGreen: '#22C55E',
  chartOrange: '#F59E0B',

  // UI elements
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  divider: '#E5E7EB',
  shadow: 'rgba(0, 0, 0, 0.08)',
  overlay: 'rgba(0, 0, 0, 0.5)',

  // Chip states
  chipDefault: '#F3F4F6',
  chipDefaultText: '#374151',
  chipSelected: '#5B9BD5',
  chipSelectedText: '#FFFFFF',

  // Toggle
  toggleActive: '#5B9BD5',
  toggleInactive: '#D1D5DB',
  toggleThumb: '#FFFFFF',

  // Progress ring
  progressBackground: '#E5E7EB',
  progressFill: '#5B9BD5',

  // Transparent
  transparent: 'transparent',
} as const;

export type ColorName = keyof typeof colors;
