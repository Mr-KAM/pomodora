import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { shadows } from '../theme/shadows';

type SessionStatus = 'completed' | 'interrupted' | 'in-progress';
type CategoryType = 'work' | 'study' | 'sport' | 'other';

interface SessionListItemProps {
  title: string;
  category: CategoryType;
  duration: string;
  status: SessionStatus;
  pomodoros?: string;
  tag?: string;
  onPress?: () => void;
  onMenuPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * SessionListItem - Session history list item
 * 
 * Shows: Category icon, title, duration, status (Completed/Interrupted)
 * Optional: Pomodoro count badge, menu button (⋮)
 */
export const SessionListItem: React.FC<SessionListItemProps> = ({
  title,
  category,
  duration,
  status,
  pomodoros,
  tag,
  onPress,
  onMenuPress,
  style,
}) => {
  const getCategoryConfig = () => {
    switch (category) {
      case 'work':
        return {
          icon: '💼',
          color: colors.categoryWork,
          bgColor: colors.categoryWorkBg,
        };
      case 'study':
        return {
          icon: '📖',
          color: colors.categoryStudy,
          bgColor: colors.categoryStudyBg,
        };
      case 'sport':
        return {
          icon: '💪',
          color: colors.categorySport,
          bgColor: colors.categorySportBg,
        };
      case 'other':
      default:
        return {
          icon: '🏷️',
          color: colors.categoryOther,
          bgColor: colors.categoryOtherBg,
        };
    }
  };

  const getStatusConfig = () => {
    switch (status) {
      case 'completed':
        return { icon: '✓', color: colors.success, label: 'Completed' };
      case 'interrupted':
        return { icon: '✕', color: colors.error, label: 'Interrupted' };
      case 'in-progress':
        return { icon: '●', color: colors.primary, label: 'In Progress' };
      default:
        return { icon: '✓', color: colors.success, label: 'Completed' };
    }
  };

  const categoryConfig = getCategoryConfig();
  const statusConfig = getStatusConfig();

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Category Icon */}
      <View style={[styles.iconContainer, { backgroundColor: categoryConfig.bgColor }]}>
        <Text style={styles.icon}>{categoryConfig.icon}</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.duration}>{duration}</Text>
          {tag && (
            <Text style={styles.tag}>#{tag}</Text>
          )}
        </View>
      </View>

      {/* Right section */}
      <View style={styles.rightSection}>
        {/* Status */}
        <View style={styles.statusContainer}>
          <Text style={[styles.statusIcon, { color: statusConfig.color }]}>
            {statusConfig.icon}
          </Text>
          <Text style={[styles.statusLabel, { color: statusConfig.color }]}>
            {statusConfig.label}
          </Text>
        </View>

        {/* Pomodoro badge */}
        {pomodoros && (
          <View style={styles.pomodoroBadge}>
            <Text style={styles.pomodoroText}>Pomodoro: {pomodoros}</Text>
          </View>
        )}
      </View>

      {/* Menu button */}
      {onMenuPress && (
        <TouchableOpacity
          style={styles.menuButton}
          onPress={onMenuPress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.menuIcon}>⋮</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: spacing.radiusLg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.card,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: spacing.radiusMd,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  content: {
    flex: 1,
    marginLeft: spacing.md,
  },
  title: {
    ...typography.labelLarge,
    color: colors.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xxs,
  },
  duration: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  tag: {
    ...typography.bodySmall,
    color: colors.primary,
    marginLeft: spacing.sm,
  },
  rightSection: {
    alignItems: 'flex-end',
    marginRight: spacing.sm,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    fontSize: 12,
    marginRight: spacing.xxs,
  },
  statusLabel: {
    ...typography.bodySmall,
  },
  pomodoroBadge: {
    backgroundColor: colors.chipDefault,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: spacing.radiusSm,
    marginTop: spacing.xs,
  },
  pomodoroText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  menuButton: {
    padding: spacing.xs,
  },
  menuIcon: {
    fontSize: 18,
    color: colors.textSecondary,
  },
});
