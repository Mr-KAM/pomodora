import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  StyleProp,
  ActivityIndicator,
} from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { shadows } from '../theme/shadows';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
}

/**
 * Button - Multi-variant button component
 * 
 * Variants:
 * - primary: Blue background, white text
 * - secondary: Gray background, dark text
 * - danger: Red background, white text (Stop button)
 * - ghost: Transparent, primary text
 */
export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  style,
  fullWidth = false,
}) => {
  const getBackgroundColor = () => {
    if (disabled) return colors.chipDefault;
    switch (variant) {
      case 'primary':
        return colors.primary;
      case 'secondary':
        return colors.chipDefault;
      case 'danger':
        return colors.error;
      case 'ghost':
        return colors.transparent;
      default:
        return colors.primary;
    }
  };

  const getTextColor = () => {
    if (disabled) return colors.textTertiary;
    switch (variant) {
      case 'primary':
      case 'danger':
        return colors.textOnPrimary;
      case 'secondary':
        return colors.textPrimary;
      case 'ghost':
        return colors.primary;
      default:
        return colors.textOnPrimary;
    }
  };

  const getHeight = () => {
    switch (size) {
      case 'small':
        return spacing.buttonHeightSm;
      case 'medium':
        return spacing.buttonHeight;
      case 'large':
        return spacing.buttonHeight + 8;
      default:
        return spacing.buttonHeight;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
          height: getHeight(),
          width: fullWidth ? '100%' : undefined,
        },
        variant === 'secondary' && styles.secondaryBorder,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <>
          {icon && icon}
          <Text
            style={[
              size === 'small' ? styles.textSmall : styles.text,
              { color: getTextColor() },
              icon && styles.textWithIcon,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

// Convenience components
export const PrimaryButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button {...props} variant="primary" />
);

export const SecondaryButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button {...props} variant="secondary" />
);

export const DangerButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button {...props} variant="danger" />
);

const styles = StyleSheet.create({
  button: {
    borderRadius: spacing.radiusMd,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
  },
  secondaryBorder: {
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: {
    ...typography.button,
  },
  textSmall: {
    ...typography.buttonSmall,
  },
  textWithIcon: {
    marginLeft: spacing.sm,
  },
});
