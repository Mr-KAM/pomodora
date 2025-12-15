import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface ProgressRingProps {
  progress: number; // 0 to 1
  size?: number;
  strokeWidth?: number;
  progressColor?: string;
  backgroundColor?: string;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * ProgressRing - Circular progress indicator
 * 
 * Used for:
 * - Timer display (main screen)
 * - Pomodoro count (3/4)
 * - Session completion
 */
export const ProgressRing: React.FC<ProgressRingProps> = ({
  progress,
  size = 200,
  strokeWidth = 12,
  progressColor = colors.progressFill,
  backgroundColor = colors.progressBackground,
  children,
  style,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress * circumference);

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Svg width={size} height={size} style={styles.svg}>
        <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
          {/* Background circle */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={backgroundColor}
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress circle */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={progressColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </G>
      </Svg>
      {children && (
        <View style={styles.content}>
          {children}
        </View>
      )}
    </View>
  );
};

/**
 * Small progress ring for pomodoro count display (e.g., 3/4)
 */
interface PomodoroCountRingProps {
  current: number;
  total: number;
  size?: number;
}

export const PomodoroCountRing: React.FC<PomodoroCountRingProps> = ({
  current,
  total,
  size = 50,
}) => {
  const progress = current / total;

  return (
    <ProgressRing
      progress={progress}
      size={size}
      strokeWidth={4}
      progressColor={colors.primary}
    >
      <Text style={styles.countText}>{current}/{total}</Text>
    </ProgressRing>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    ...typography.labelSmall,
    color: colors.textSecondary,
  },
});
