import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Card, Chip, PrimaryButton, SecondaryButton, ToggleRow, Icon } from '../components';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { useApp } from '../store/AppContext';
import { RootStackParamList, SessionCategory } from '../navigation/types';
import { categoryConfig, durationPresets } from '../utils/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

/**
 * NewSessionSheet - Modal for creating new session
 * 
 * Shows:
 * - Activity Category selector
 * - Title input
 * - Duration selector (preset buttons + custom)
 * - Short break toggle
 * - Long break toggle
 * - Start / Cancel buttons
 */
export const NewSessionSheet: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { startSession, state } = useApp();
  const { settings } = state;

  const [category, setCategory] = useState<SessionCategory | null>(null);
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState(25);
  const [customDuration, setCustomDuration] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [shortBreakEnabled, setShortBreakEnabled] = useState(true);
  const [longBreakEnabled, setLongBreakEnabled] = useState(false);

  const [errors, setErrors] = useState<{ category?: boolean; title?: boolean }>({});

  const handleDurationSelect = (value: number) => {
    setDuration(value);
    setIsCustom(false);
  };

  const handleCustomDuration = () => {
    setIsCustom(true);
    if (customDuration) {
      setDuration(parseInt(customDuration, 10) || 25);
    }
  };

  const handleStart = () => {
    const newErrors: { category?: boolean; title?: boolean } = {};
    
    if (!category) {
      newErrors.category = true;
    }
    if (!title.trim()) {
      newErrors.title = true;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    startSession({
      title: title.trim(),
      category: category!,
      duration: isCustom && customDuration ? parseInt(customDuration, 10) : duration,
      date: new Date(),
      pomodorosCompleted: 0,
      pomodorosTotal: settings.cyclesBeforeLongBreak,
    });

    navigation.replace('SessionRunning', { sessionId: '' });
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>New Session</Text>
        <TouchableOpacity onPress={handleCancel}>
          <Icon name="close" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Category Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Activity Category</Text>
          <View style={styles.categoryRow}>
            {Object.entries(categoryConfig).map(([key, config]) => (
              <Chip
                key={key}
                label={config.label}
                selected={category === key}
                onPress={() => {
                  setCategory(key as SessionCategory);
                  setErrors({ ...errors, category: false });
                }}
                variant="category"
                categoryColor={config.color}
                categoryBgColor={config.bgColor}
              />
            ))}
          </View>
          {errors.category && (
            <Text style={styles.errorText}>Please select a category</Text>
          )}
        </View>

        {/* Title Input */}
        <View style={styles.section}>
          <TextInput
            style={[
              styles.titleInput,
              errors.title && styles.inputError,
            ]}
            placeholder="Title  e.g., Write the report"
            placeholderTextColor={colors.textTertiary}
            value={title}
            onChangeText={(text) => {
              setTitle(text);
              setErrors({ ...errors, title: false });
            }}
          />
          {errors.title && (
            <Text style={styles.errorText}>Please enter a title</Text>
          )}
        </View>

        {/* Duration Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Duration</Text>
          <View style={styles.durationRow}>
            {durationPresets.map((preset) => (
              <TouchableOpacity
                key={preset}
                style={[
                  styles.durationChip,
                  duration === preset && !isCustom && styles.durationChipSelected,
                ]}
                onPress={() => handleDurationSelect(preset)}
              >
                <Text
                  style={[
                    styles.durationText,
                    duration === preset && !isCustom && styles.durationTextSelected,
                  ]}
                >
                  {preset}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[
                styles.durationChip,
                styles.customChip,
                isCustom && styles.durationChipSelected,
              ]}
              onPress={handleCustomDuration}
            >
              <Text
                style={[
                  styles.durationText,
                  isCustom && styles.durationTextSelected,
                ]}
              >
                Custom
              </Text>
            </TouchableOpacity>
          </View>
          {isCustom && (
            <TextInput
              style={styles.customInput}
              placeholder="Enter minutes"
              placeholderTextColor={colors.textTertiary}
              value={customDuration}
              onChangeText={setCustomDuration}
              keyboardType="numeric"
            />
          )}
        </View>

        {/* Break Toggles */}
        <View style={styles.section}>
          <ToggleRow
            label={`Enable short break (${settings.shortBreakDuration} min)`}
            value={shortBreakEnabled}
            onValueChange={setShortBreakEnabled}
          />
          <ToggleRow
            label={`Long break (${settings.longBreakDuration} min after ${settings.cyclesBeforeLongBreak} Pomodoros)`}
            value={longBreakEnabled}
            onValueChange={setLongBreakEnabled}
          />
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footer}>
        <PrimaryButton
          title="Start"
          onPress={handleStart}
          style={styles.startButton}
        />
        <SecondaryButton
          title="Cancel"
          onPress={handleCancel}
          style={styles.cancelButton}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    borderTopLeftRadius: spacing.radiusXl,
    borderTopRightRadius: spacing.radiusXl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.screenPadding,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  headerTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.screenPadding,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    ...typography.labelMedium,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  titleInput: {
    backgroundColor: colors.background,
    borderRadius: spacing.radiusMd,
    padding: spacing.md,
    ...typography.bodyLarge,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    ...typography.bodySmall,
    color: colors.error,
    marginTop: spacing.xs,
  },
  durationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  durationChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: spacing.radiusFull,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  customChip: {
    paddingHorizontal: spacing.md,
  },
  durationChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  durationText: {
    ...typography.labelMedium,
    color: colors.textPrimary,
  },
  durationTextSelected: {
    color: colors.textOnPrimary,
  },
  customInput: {
    marginTop: spacing.sm,
    backgroundColor: colors.background,
    borderRadius: spacing.radiusMd,
    padding: spacing.md,
    ...typography.bodyMedium,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  footer: {
    flexDirection: 'row',
    padding: spacing.screenPadding,
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  startButton: {
    flex: 1,
  },
  cancelButton: {
    flex: 1,
  },
});
