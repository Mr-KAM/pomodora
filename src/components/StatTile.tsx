import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { shadows } from '../theme/shadows';

interface StatTileProps {
  value: string | number;
  label: string;
  icon?: React.ReactNode;
  color?: string;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * StatTile - Small KPI card
 * 
 * Used for: Weekly Pomodoros, Streak, Focus Time, etc.
 * Displays: Icon (optional), value, label
 */
export const StatTile: React.FC<StatTileProps> = ({
  value,
  label,
  icon,
  color,
  backgroundColor,
  style,
}) => {
  return (
    <View
      style={[
        styles.container,
        backgroundColor && { backgroundColor },
        style,
      ]}
    >
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={[styles.value, color && { color }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: spacing.radiusLg,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
    ...shadows.card,
  },
  iconContainer: {
    marginBottom: spacing.sm,
  },
  value: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  label: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xxs,
    textAlign: 'center',
  },
});
