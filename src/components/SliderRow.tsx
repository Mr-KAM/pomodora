import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface SliderRowProps {
  label: string;
  value: number;
  minValue: number;
  maxValue: number;
  onValueChange: (value: number) => void;
  unit?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * SliderRow - Settings slider component
 * 
 * Label on top, slider with value display
 * Used for timer durations
 */
export const SliderRow: React.FC<SliderRowProps> = ({
  label,
  value,
  minValue,
  maxValue,
  onValueChange,
  unit = '',
  style,
}) => {
  // Note: Using a simple View representation since Slider needs additional setup
  // In production, use @react-native-community/slider
  const progress = (value - minValue) / (maxValue - minValue);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}{unit}</Text>
      </View>
      <View style={styles.sliderTrack}>
        <View style={[styles.sliderFill, { width: `${progress * 100}%` }]} />
        <View style={[styles.sliderThumb, { left: `${progress * 100}%` }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.md,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  value: {
    ...typography.labelLarge,
    color: colors.textPrimary,
  },
  sliderTrack: {
    height: 4,
    backgroundColor: colors.progressBackground,
    borderRadius: 2,
    position: 'relative',
  },
  sliderFill: {
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
    position: 'absolute',
    left: 0,
    top: 0,
  },
  sliderThumb: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.primary,
    position: 'absolute',
    top: -6,
    marginLeft: -8,
  },
});
