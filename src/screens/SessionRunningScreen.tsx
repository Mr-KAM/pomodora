import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import {
  AppHeader,
  ProgressRing,
  PrimaryButton,
  SecondaryButton,
  DangerButton,
  Icon,
} from '../components';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { useApp } from '../store/AppContext';
import { RootStackParamList } from '../navigation/types';
import { formatTimeMMSS } from '../utils/formatTime';
import { categoryConfig } from '../utils/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type ScreenRouteProp = RouteProp<RootStackParamList, 'SessionRunning'>;

/**
 * SessionRunningScreen - Active timer screen
 * 
 * Shows:
 * - Back button and settings in header
 * - Large circular progress timer
 * - Category, pomodoro count, and "Focus" label
 * - Pause/Resume button
 * - Stop and Finish buttons
 * - Add note option
 */
export const SessionRunningScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ScreenRouteProp>();
  const { state, dispatch, completeSession, stopSession } = useApp();
  const { currentSession, isTimerRunning, remainingTime } = state;

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Timer effect
  useEffect(() => {
    if (isTimerRunning && remainingTime > 0) {
      intervalRef.current = setInterval(() => {
        dispatch({ type: 'SET_REMAINING_TIME', payload: remainingTime - 1 });
      }, 1000);
    } else if (remainingTime === 0 && currentSession) {
      // Timer completed
      handleFinish();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isTimerRunning, remainingTime]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handlePauseResume = () => {
    if (isTimerRunning) {
      dispatch({ type: 'PAUSE_TIMER' });
    } else {
      dispatch({ type: 'RESUME_TIMER' });
    }
  };

  const handleStop = () => {
    stopSession();
    navigation.goBack();
  };

  const handleFinish = () => {
    completeSession();
    navigation.replace('EndOfSession', { sessionId: currentSession?.id || '' });
  };

  if (!currentSession) {
    return (
      <View style={styles.container}>
        <AppHeader
          title="Session"
          leftIcon={<Icon name="arrow-left" size={24} color={colors.textOnPrimary} />}
          onLeftPress={handleBack}
        />
        <View style={styles.centerContent}>
          <Text style={styles.noSessionText}>No active session</Text>
        </View>
      </View>
    );
  }

  const totalTime = currentSession.duration * 60;
  const progress = (totalTime - remainingTime) / totalTime;
  const categoryInfo = categoryConfig[currentSession.category];

  return (
    <View style={styles.container}>
      <AppHeader
        title={currentSession.title}
        leftIcon={<Icon name="arrow-left" size={24} color={colors.textOnPrimary} />}
        rightIcon={<Icon name="settings" size={24} color={colors.textOnPrimary} />}
        onLeftPress={handleBack}
      />

      <View style={styles.content}>
        {/* Timer Ring */}
        <View style={styles.timerContainer}>
          <ProgressRing
            progress={progress}
            size={280}
            strokeWidth={16}
            progressColor={colors.primary}
          >
            <Text style={styles.timerText}>{formatTimeMMSS(remainingTime)}</Text>
            <Text style={styles.timerLabel}>MM:SS</Text>
          </ProgressRing>
        </View>

        {/* Session Info */}
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>{categoryInfo.icon}</Text>
            <Text style={styles.infoText}>{categoryInfo.label}</Text>
          </View>
          <View style={styles.infoSeparator} />
          <View style={styles.infoItem}>
            <Text style={styles.infoValue}>
              {currentSession.pomodorosCompleted}/{currentSession.pomodorosTotal}
            </Text>
            <Text style={styles.infoText}>Pomodoros</Text>
          </View>
          <View style={styles.infoSeparator} />
          <View style={styles.infoItem}>
            <Text style={styles.infoText}>Focus</Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <PrimaryButton
            title={isTimerRunning ? 'Pause' : 'Resume'}
            onPress={handlePauseResume}
            fullWidth
            style={styles.mainButton}
          />
          <View style={styles.buttonRow}>
            <DangerButton
              title="Stop"
              onPress={handleStop}
              style={styles.halfButton}
            />
            <SecondaryButton
              title="Finish"
              onPress={handleFinish}
              style={styles.halfButton}
            />
          </View>
        </View>

        {/* Add Note */}
        <TouchableOpacity style={styles.addNote}>
          <Text style={styles.addNoteText}>Add a note</Text>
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
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noSessionText: {
    ...typography.bodyLarge,
    color: colors.textSecondary,
  },
  timerContainer: {
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
  },
  timerText: {
    ...typography.displayLarge,
    color: colors.textPrimary,
  },
  timerLabel: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    marginTop: spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xxxl,
  },
  infoItem: {
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  infoSeparator: {
    width: 1,
    height: 24,
    backgroundColor: colors.border,
  },
  infoIcon: {
    fontSize: 20,
    marginBottom: spacing.xs,
  },
  infoValue: {
    ...typography.labelLarge,
    color: colors.textPrimary,
  },
  infoText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  controls: {
    width: '100%',
    gap: spacing.md,
  },
  mainButton: {
    marginBottom: spacing.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  halfButton: {
    flex: 1,
  },
  addNote: {
    marginTop: spacing.xxl,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.chipDefault,
    borderRadius: spacing.radiusMd,
  },
  addNoteText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },
});
