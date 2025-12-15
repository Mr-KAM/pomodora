import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: 'default' | 'category';
  categoryColor?: string;
  categoryBgColor?: string;
}

/**
 * Chip - Filter/category chip component
 * 
 * States: normal (gray bg) / selected (primary bg)
 * Used for: All, Today, Week, Month + categories (Work, Study, Sport, Other)
 */
export const Chip: React.FC<ChipProps> = ({
  label,
  selected = false,
  onPress,
  icon,
  style,
  variant = 'default',
  categoryColor,
  categoryBgColor,
}) => {
  const getBackgroundColor = () => {
    if (variant === 'category' && categoryBgColor) {
      return selected ? categoryColor : categoryBgColor;
    }
    return selected ? colors.chipSelected : colors.chipDefault;
  };

  const getTextColor = () => {
    if (variant === 'category' && categoryColor) {
      return selected ? colors.textOnPrimary : categoryColor;
    }
    return selected ? colors.chipSelectedText : colors.chipDefaultText;
  };

  return (
    <TouchableOpacity
      style={[
        styles.chip,
        { backgroundColor: getBackgroundColor() },
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {icon && <>{icon}</>}
      <Text
        style={[
          styles.label,
          { color: getTextColor() },
          icon && styles.labelWithIcon,
        ]}
      >
        {label}
      </Text>
      {selected && variant === 'default' && (
        <Text style={styles.checkmark}>✓</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    height: spacing.chipHeight,
    paddingHorizontal: spacing.md,
    borderRadius: spacing.radiusFull,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.chip,
  },
  labelWithIcon: {
    marginLeft: spacing.xs,
  },
  checkmark: {
    marginLeft: spacing.xs,
    color: colors.textOnPrimary,
    fontSize: 12,
  },
});
