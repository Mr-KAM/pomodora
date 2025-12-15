import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { shadows } from '../theme/shadows';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: keyof typeof spacing | number;
  noPadding?: boolean;
}

/**
 * Card - Standard container component
 * 
 * White background, rounded corners (16px), light shadow
 */
export const Card: React.FC<CardProps> = ({
  children,
  style,
  padding = 'cardPadding',
  noPadding = false,
}) => {
  const paddingValue = noPadding
    ? 0
    : typeof padding === 'number'
    ? padding
    : spacing[padding];

  return (
    <View style={[styles.card, { padding: paddingValue }, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: spacing.radiusLg,
    ...shadows.card,
  },
});
