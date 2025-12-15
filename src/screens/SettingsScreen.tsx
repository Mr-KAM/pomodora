import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

import {
  AppHeader,
  Card,
  ToggleRow,
  SliderRow,
  SectionHeader,
  PrimaryButton,
  DangerButton,
  Icon,
} from '../components';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { useApp } from '../store/AppContext';

const accentColors = [
  { color: colors.primary, name: 'Blue' },
  { color: '#3B82F6', name: 'Bright Blue' },
  { color: '#22C55E', name: 'Green' },
  { color: '#EF4444', name: 'Red' },
  { color: '#A855F7', name: 'Purple' },
];

/**
 * SettingsScreen - App settings
 * 
 * Sections:
 * - Timer (Pomodoro Duration, Short/Long Pause, Cycles)
 * - Notifications (Sounds, Vibration, Silent Mode, Reminders)
 * - Appearance (Theme, Accent Color)
 * - Data & Account (Export, Reset, Privacy, Profile, Cloud Backup)
 */
export const SettingsScreen: React.FC = () => {
  const { state, updateSettings } = useApp();
  const { settings } = state;

  const handleThemeChange = (theme: 'light' | 'dark') => {
    updateSettings({ theme });
  };

  const handleAccentColorChange = (color: string) => {
    updateSettings({ accentColor: color });
  };

  const handleExportData = () => {
    console.log('Export data');
  };

  const handleResetData = () => {
    console.log('Reset data');
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Settings" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Timer Section */}
        <SectionHeader title="Timer" />
        <Card style={styles.sectionCard}>
          <SliderRow
            label="Pomodoro Duration (min)"
            value={settings.pomodoroDuration}
            minValue={5}
            maxValue={60}
            onValueChange={(value) => updateSettings({ pomodoroDuration: value })}
          />
          <View style={styles.divider} />
          <SliderRow
            label="Short Pause (min)"
            value={settings.shortBreakDuration}
            minValue={1}
            maxValue={15}
            onValueChange={(value) => updateSettings({ shortBreakDuration: value })}
          />
          <View style={styles.divider} />
          <SliderRow
            label="Long Pause (min)"
            value={settings.longBreakDuration}
            minValue={10}
            maxValue={30}
            onValueChange={(value) => updateSettings({ longBreakDuration: value })}
          />
          <View style={styles.divider} />
          <View style={styles.cyclesRow}>
            <Text style={styles.cyclesLabel}>Cycles before Long Pause</Text>
            <View style={styles.cycleSelector}>
              <Text style={styles.cycleValue}>{settings.cyclesBeforeLongBreak}</Text>
              <Icon name="menu" size={16} color={colors.textTertiary} />
            </View>
          </View>
        </Card>

        {/* Notifications Section */}
        <SectionHeader title="Notifications" />
        <Card style={styles.sectionCard}>
          <View style={styles.toggleGrid}>
            <View style={styles.toggleHalf}>
              <ToggleRow
                label="Sounds"
                value={settings.soundsEnabled}
                onValueChange={(value) => updateSettings({ soundsEnabled: value })}
              />
            </View>
            <View style={styles.toggleHalf}>
              <ToggleRow
                label="Vibration"
                value={settings.vibrationEnabled}
                onValueChange={(value) => updateSettings({ vibrationEnabled: value })}
              />
            </View>
            <View style={styles.toggleHalf}>
              <ToggleRow
                label="Silent Mode"
                value={settings.silentMode}
                onValueChange={(value) => updateSettings({ silentMode: value })}
              />
            </View>
            <View style={styles.toggleHalf}>
              <ToggleRow
                label="Reminders"
                value={settings.remindersEnabled}
                onValueChange={(value) => updateSettings({ remindersEnabled: value })}
              />
            </View>
          </View>
        </Card>

        {/* Appearance Section */}
        <SectionHeader title="Appearance" />
        <Card style={styles.sectionCard}>
          <View style={styles.themeRow}>
            <Text style={styles.settingLabel}>Theme</Text>
            <View style={styles.themePicker}>
              <TouchableOpacity
                style={[
                  styles.themeOption,
                  settings.theme === 'light' && styles.themeOptionSelected,
                ]}
                onPress={() => handleThemeChange('light')}
              >
                <Text style={styles.themeIcon}>☀️</Text>
                <Text
                  style={[
                    styles.themeText,
                    settings.theme === 'light' && styles.themeTextSelected,
                  ]}
                >
                  Light
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.themeOption,
                  settings.theme === 'dark' && styles.themeOptionSelected,
                ]}
                onPress={() => handleThemeChange('dark')}
              >
                <Text style={styles.themeIcon}>🌙</Text>
                <Text
                  style={[
                    styles.themeText,
                    settings.theme === 'dark' && styles.themeTextSelected,
                  ]}
                >
                  Dark
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.accentRow}>
            <Text style={styles.settingLabel}>Accent Color</Text>
            <View style={styles.colorPicker}>
              {accentColors.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.colorOption,
                    { backgroundColor: item.color },
                    settings.accentColor === item.color && styles.colorOptionSelected,
                  ]}
                  onPress={() => handleAccentColorChange(item.color)}
                />
              ))}
            </View>
          </View>
        </Card>

        {/* Data & Account Section */}
        <SectionHeader title="Data & Account" />
        <Card style={styles.sectionCard}>
          <View style={styles.buttonRow}>
            <PrimaryButton
              title="Export Data"
              onPress={handleExportData}
              style={styles.actionButton}
            />
            <DangerButton
              title="Reset Data"
              onPress={handleResetData}
              style={styles.actionButton}
            />
          </View>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.linkRow}>
            <Text style={styles.linkText}>Privacy Policy</Text>
            <Icon name="arrow-left" size={16} color={colors.textTertiary} style={styles.linkArrow} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkRow}>
            <Text style={styles.linkText}>Profile</Text>
            <Icon name="arrow-left" size={16} color={colors.textTertiary} style={styles.linkArrow} />
          </TouchableOpacity>
          <View style={styles.divider} />
          <ToggleRow
            label="Cloud Backup"
            value={settings.cloudBackupEnabled}
            onValueChange={(value) => updateSettings({ cloudBackupEnabled: value })}
          />
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.screenPadding,
    paddingBottom: spacing.xxxl,
  },
  sectionCard: {
    marginBottom: spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginVertical: spacing.sm,
  },
  cyclesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  cyclesLabel: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  cycleSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.chipDefault,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.radiusSm,
  },
  cycleValue: {
    ...typography.labelMedium,
    color: colors.textPrimary,
    marginRight: spacing.sm,
  },
  toggleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  toggleHalf: {
    width: '50%',
  },
  themeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  settingLabel: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  themePicker: {
    flexDirection: 'row',
    backgroundColor: colors.chipDefault,
    borderRadius: spacing.radiusMd,
    padding: spacing.xxs,
  },
  themeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.radiusSm,
  },
  themeOptionSelected: {
    backgroundColor: colors.surface,
  },
  themeIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  themeText: {
    ...typography.labelSmall,
    color: colors.textSecondary,
  },
  themeTextSelected: {
    color: colors.textPrimary,
  },
  accentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  colorPicker: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  colorOption: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.transparent,
  },
  colorOptionSelected: {
    borderColor: colors.textPrimary,
    borderWidth: 3,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  linkText: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  linkArrow: {
    transform: [{ rotate: '180deg' }],
  },
});
