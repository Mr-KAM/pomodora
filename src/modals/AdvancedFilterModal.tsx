import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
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
import { categoryConfig } from '../utils/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

/**
 * AdvancedFilterModal - Advanced session filtering
 * 
 * Shows:
 * - Status filter (Completed, Interrupted, All)
 * - Category multi-select
 * - Duration range
 * - Date range
 * - Tags filter
 * - Apply / Reset buttons
 */
export const AdvancedFilterModal: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { state, updateFilters } = useApp();

  const [selectedCategories, setSelectedCategories] = useState<SessionCategory[]>(
    state.filters.categories
  );
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'completed' | 'interrupted'>('all');
  const [showCompleted, setShowCompleted] = useState(true);
  const [showInterrupted, setShowInterrupted] = useState(true);
  const [minDuration, setMinDuration] = useState<number | null>(null);
  const [maxDuration, setMaxDuration] = useState<number | null>(null);

  const handleCategoryToggle = (category: SessionCategory) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleApply = () => {
    updateFilters({
      categories: selectedCategories,
    });
    navigation.goBack();
  };

  const handleReset = () => {
    setSelectedCategories([]);
    setSelectedStatus('all');
    setShowCompleted(true);
    setShowInterrupted(true);
    setMinDuration(null);
    setMaxDuration(null);
  };

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Advanced Filter</Text>
        <TouchableOpacity onPress={handleClose}>
          <Icon name="close" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Status Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Status</Text>
          <View style={styles.statusRow}>
            <Chip
              label="All"
              selected={selectedStatus === 'all'}
              onPress={() => setSelectedStatus('all')}
            />
            <Chip
              label="Completed"
              selected={selectedStatus === 'completed'}
              onPress={() => setSelectedStatus('completed')}
            />
            <Chip
              label="Interrupted"
              selected={selectedStatus === 'interrupted'}
              onPress={() => setSelectedStatus('interrupted')}
            />
          </View>
        </View>

        {/* Category Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoryGrid}>
            {Object.entries(categoryConfig).map(([key, config]) => (
              <TouchableOpacity
                key={key}
                style={[
                  styles.categoryCard,
                  {
                    backgroundColor: selectedCategories.includes(key as SessionCategory)
                      ? config.color
                      : config.bgColor,
                  },
                ]}
                onPress={() => handleCategoryToggle(key as SessionCategory)}
              >
                <Text style={styles.categoryIcon}>{config.icon}</Text>
                <Text
                  style={[
                    styles.categoryLabel,
                    {
                      color: selectedCategories.includes(key as SessionCategory)
                        ? colors.textOnPrimary
                        : config.color,
                    },
                  ]}
                >
                  {config.label}
                </Text>
                {selectedCategories.includes(key as SessionCategory) && (
                  <View style={styles.checkMark}>
                    <Icon name="check" size={12} color={colors.textOnPrimary} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Duration Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Duration</Text>
          <View style={styles.durationRow}>
            <View style={styles.durationInput}>
              <Text style={styles.durationLabel}>Min</Text>
              <View style={styles.durationValue}>
                <Text style={styles.durationValueText}>
                  {minDuration ?? 'Any'}
                </Text>
              </View>
            </View>
            <Text style={styles.durationSeparator}>to</Text>
            <View style={styles.durationInput}>
              <Text style={styles.durationLabel}>Max</Text>
              <View style={styles.durationValue}>
                <Text style={styles.durationValueText}>
                  {maxDuration ?? 'Any'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Show/Hide Toggles */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Show Sessions</Text>
          <Card style={styles.toggleCard}>
            <ToggleRow
              label="Completed sessions"
              value={showCompleted}
              onValueChange={setShowCompleted}
            />
            <View style={styles.divider} />
            <ToggleRow
              label="Interrupted sessions"
              value={showInterrupted}
              onValueChange={setShowInterrupted}
            />
          </Card>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footer}>
        <SecondaryButton
          title="Reset"
          onPress={handleReset}
          style={styles.resetButton}
        />
        <PrimaryButton
          title="Apply Filters"
          onPress={handleApply}
          style={styles.applyButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.screenPadding,
    backgroundColor: colors.surface,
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
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.labelLarge,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  statusRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  categoryCard: {
    width: '48%',
    padding: spacing.md,
    borderRadius: spacing.radiusMd,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  categoryIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  categoryLabel: {
    ...typography.labelMedium,
  },
  checkMark: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
  },
  durationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  durationInput: {
    flex: 1,
  },
  durationLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  durationValue: {
    backgroundColor: colors.surface,
    borderRadius: spacing.radiusMd,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  durationValueText: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  durationSeparator: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    marginTop: spacing.lg,
  },
  toggleCard: {
    padding: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginHorizontal: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    padding: spacing.screenPadding,
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  resetButton: {
    flex: 1,
  },
  applyButton: {
    flex: 2,
  },
});
