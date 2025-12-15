import React from 'react';
import { View, Text, StyleSheet, Switch, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface ToggleRowProps {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  description?: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

/**
 * ToggleRow - Settings toggle component
 * 
 * Label on left, switch on right
 * Optional description below label
 */
export const ToggleRow: React.FC<ToggleRowProps> = ({
  label,
  value,
  onValueChange,
  description,
  style,
  disabled = false,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.labelContainer}>
        <Text style={[styles.label, disabled && styles.labelDisabled]}>
          {label}
        </Text>
        {description && (
          <Text style={styles.description}>{description}</Text>
        )}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{
          false: colors.toggleInactive,
          true: colors.toggleActive,
        }}
        thumbColor={colors.toggleThumb}
        ios_backgroundColor={colors.toggleInactive}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  labelContainer: {
    flex: 1,
    marginRight: spacing.md,
  },
  label: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  labelDisabled: {
    color: colors.textTertiary,
  },
  description: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xxs,
  },
});
