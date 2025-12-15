import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { shadows } from '../theme/shadows';

interface FABProps {
  onPress: () => void;
  icon?: 'play' | 'plus' | 'stop';
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

/**
 * FAB - Floating Action Button
 * 
 * Orange accent color with play icon
 * Used for "Start" action
 */
export const FAB: React.FC<FABProps> = ({
  onPress,
  icon = 'play',
  style,
  disabled = false,
}) => {
  const renderIcon = () => {
    switch (icon) {
      case 'play':
        return (
          <Svg width={24} height={24} viewBox="0 0 24 24" fill={colors.textOnAccent}>
            <Path d="M8 5v14l11-7z" />
          </Svg>
        );
      case 'plus':
        return (
          <Svg width={24} height={24} viewBox="0 0 24 24" fill={colors.textOnAccent}>
            <Path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </Svg>
        );
      case 'stop':
        return (
          <Svg width={24} height={24} viewBox="0 0 24 24" fill={colors.textOnAccent}>
            <Path d="M6 6h12v12H6z" />
          </Svg>
        );
      default:
        return null;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.fab,
        disabled && styles.fabDisabled,
        shadows.fab,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      {renderIcon()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fab: {
    width: spacing.fabSize,
    height: spacing.fabSize,
    borderRadius: spacing.fabSize / 2,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabDisabled: {
    backgroundColor: colors.textTertiary,
  },
});
