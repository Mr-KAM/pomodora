import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface SectionHeaderProps {
  title: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * SectionHeader - Section divider with title
 * 
 * Used to separate content sections in screens
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
  },
  title: {
    ...typography.h4,
    color: colors.primary,
  },
});
