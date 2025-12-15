import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import {
  AppHeader,
  Card,
  PrimaryButton,
  SecondaryButton,
  PomodoroCountRing,
  Icon,
} from '../components';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { useApp } from '../store/AppContext';
import { RootStackParamList } from '../navigation/types';
import { categoryConfig } from '../utils/mockData';
import { formatTimeRange } from '../utils/formatTime';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type ScreenRouteProp = RouteProp<RootStackParamList, 'EndOfSession'>;

/**
 * EndOfSessionScreen - Session completion modal
 * 
 * Shows:
 * - Success checkmark
 * - Session details (title, category, duration, time, pomodoros)
 * - Start Break / Restart Pomodoro buttons
 * - Concentration level rating (1-5 stars)
 * - Optional comment input
 * - View in Statistics link
 */
export const EndOfSessionScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ScreenRouteProp>();
  const { state } = useApp();

  const [concentrationLevel, setConcentrationLevel] = useState(3);
  const [comment, setComment] = useState('');

  // Find the session that just completed
  const session = state.sessions.find((s) => s.id === route.params.sessionId) || state.sessions[0];

  const handleClose = () => {
    navigation.navigate('MainTabs');
  };

  const handleStartBreak = () => {
    // TODO: Start break timer
    navigation.navigate('MainTabs');
  };

  const handleRestartPomodoro = () => {
    // TODO: Restart same session
    navigation.navigate('MainTabs');
  };

  const handleViewStatistics = () => {
    navigation.navigate('MainTabs');
    // Navigate to Statistics tab
  };

  if (!session) {
    return (
      <View style={styles.container}>
        <AppHeader
          title="End of Session"
          rightIcon={<Icon name="close" size={24} color={colors.textOnPrimary} />}
          onRightPress={handleClose}
        />
        <View style={styles.content}>
          <Text style={styles.noSessionText}>Session not found</Text>
        </View>
      </View>
    );
  }

  const categoryInfo = categoryConfig[session.category];
  const endTime = new Date();
  const startTime = new Date(endTime.getTime() - session.duration * 60 * 1000);

  return (
    <View style={styles.container}>
      <AppHeader
        title="End of Session"
        rightIcon={<Icon name="close" size={24} color={colors.textOnPrimary} />}
        onRightPress={handleClose}
      />

      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.successIcon}>
          <Icon name="check" size={48} color={colors.textOnPrimary} />
        </View>
        <Text style={styles.successText}>Session Completed</Text>

        {/* Session Details Card */}
        <Card style={styles.detailsCard}>
          <View style={styles.detailsHeader}>
            <View style={styles.detailsLeft}>
              <Text style={styles.sessionTitle}>{session.title}</Text>
              <View style={styles.categoryRow}>
                <Text style={styles.categoryIcon}>{categoryInfo.icon}</Text>
                <Text style={styles.categoryLabel}>{categoryInfo.label}</Text>
              </View>
              <Text style={styles.detailText}>Duration: {session.duration}:00</Text>
              <Text style={styles.detailText}>
                Time: {formatTimeRange(startTime, endTime)}
              </Text>
              <Text style={styles.detailText}>
                Pomodoros: {session.pomodorosCompleted}/{session.pomodorosTotal}
              </Text>
            </View>
            <PomodoroCountRing
              current={session.pomodorosCompleted}
              total={session.pomodorosTotal}
              size={60}
            />
          </View>
        </Card>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <PrimaryButton
            title="Start Break"
            onPress={handleStartBreak}
            fullWidth
          />
          <SecondaryButton
            title="Restart Pomodoro"
            onPress={handleRestartPomodoro}
            fullWidth
          />
        </View>

        {/* Concentration Level */}
        <View style={styles.ratingSection}>
          <Text style={styles.ratingLabel}>Concentration Level</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((level) => (
              <TouchableOpacity
                key={level}
                onPress={() => setConcentrationLevel(level)}
              >
                <Text
                  style={[
                    styles.star,
                    level <= concentrationLevel && styles.starFilled,
                  ]}
                >
                  ★
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Comment */}
        <TextInput
          style={styles.commentInput}
          placeholder="Comment (optional)"
          placeholderTextColor={colors.textTertiary}
          value={comment}
          onChangeText={setComment}
          multiline
        />

        {/* View Statistics Link */}
        <TouchableOpacity onPress={handleViewStatistics}>
          <Text style={styles.linkText}>View in Statistics</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.screenPadding,
    alignItems: 'center',
  },
  noSessionText: {
    ...typography.bodyLarge,
    color: colors.textSecondary,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  successText: {
    ...typography.h3,
    color: colors.success,
    marginBottom: spacing.lg,
  },
  detailsCard: {
    width: '100%',
    marginBottom: spacing.lg,
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  detailsLeft: {
    flex: 1,
  },
  sessionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  categoryIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  categoryLabel: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },
  detailText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xxs,
  },
  actions: {
    width: '100%',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  ratingSection: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  ratingLabel: {
    ...typography.labelMedium,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  starsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  star: {
    fontSize: 32,
    color: colors.border,
  },
  starFilled: {
    color: colors.warning,
  },
  commentInput: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: spacing.radiusMd,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...typography.bodyMedium,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  linkText: {
    ...typography.labelMedium,
    color: colors.primary,
  },
});
