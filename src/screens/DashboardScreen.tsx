import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { AppHeader, Card, Chip, StatTile, SessionListItem, FAB, Icon } from '../components';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { useApp } from '../store/AppContext';
import { RootStackParamList } from '../navigation/types';
import { calculateDailyStats, calculateWeeklyStats } from '../utils/statsCalculations';
import { formatTotalTime } from '../utils/formatTime';
import { categoryConfig } from '../utils/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

/**
 * DashboardScreen - Main home screen
 * 
 * Shows:
 * - Daily Summary (completed pomodoros, total time, best category)
 * - Statistics (weekly pomodoros, streak, weekly focus chart)
 * - Filter chips (All, Today, Week, Month + categories)
 * - Recent Activities list
 * - FAB to start new session
 */
export const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { state, updateFilters } = useApp();
  const { sessions, filters } = state;

  const dailyStats = calculateDailyStats(sessions);
  const weeklyStats = calculateWeeklyStats(sessions);

  // Get recent sessions (limit to 4)
  const recentSessions = sessions
    .filter((s) => s.status !== 'in-progress')
    .slice(0, 4);

  const handleStartPress = () => {
    navigation.navigate('NewSession');
  };

  const handlePeriodFilter = (period: 'all' | 'today' | 'week' | 'month') => {
    updateFilters({ period });
  };

  const handleCategoryFilter = (category: 'work' | 'study' | 'sport' | 'other') => {
    const currentCategories = filters.categories;
    const newCategories = currentCategories.includes(category)
      ? currentCategories.filter((c) => c !== category)
      : [...currentCategories, category];
    updateFilters({ categories: newCategories });
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Dashboard"
        rightIcon={<Icon name="user" size={24} color={colors.textOnPrimary} />}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Daily Summary Card */}
        <Card style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Daily Summary</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Icon name="check" size={24} color={colors.success} />
              <Text style={styles.summaryValue}>{dailyStats.completedPomodoros}</Text>
              <Text style={styles.summaryLabel}>Completed{'\n'}Pomodoros</Text>
            </View>
            <View style={styles.summaryItem}>
              <Icon name="clock" size={24} color={colors.primary} />
              <Text style={styles.summaryValue}>{formatTotalTime(dailyStats.totalTime)}</Text>
              <Text style={styles.summaryLabel}>Total Time</Text>
            </View>
            <View style={styles.summaryItem}>
              <Icon name="trophy" size={24} color={colors.warning} />
              <Text style={styles.summaryValue}>
                {dailyStats.bestCategory
                  ? categoryConfig[dailyStats.bestCategory].label
                  : '-'}
              </Text>
              <Text style={styles.summaryLabel}>Best Category</Text>
            </View>
          </View>
        </Card>

        {/* Statistics Section */}
        <Text style={styles.sectionHeader}>Statistics</Text>
        <View style={styles.statsRow}>
          <StatTile
            value={weeklyStats.totalPomodoros}
            label="Weekly Pomodoros"
            icon={<Icon name="leaf" size={20} color={colors.success} />}
            backgroundColor={colors.successLight}
            style={styles.statTile}
          />
          <StatTile
            value={weeklyStats.streak}
            label="Streak"
            icon={<Icon name="flame" size={20} color={colors.categoryStudy} />}
            backgroundColor={colors.categoryStudyBg}
            style={styles.statTile}
          />
          <Card style={[styles.statTile, styles.chartCard]}>
            <Text style={styles.chartTitle}>Weekly Focus</Text>
            <View style={styles.miniChart}>
              {weeklyStats.pomodorosByDay.map((count, index) => (
                <View key={index} style={styles.chartBarContainer}>
                  <View
                    style={[
                      styles.chartBar,
                      {
                        height: Math.max(4, (count / Math.max(...weeklyStats.pomodorosByDay, 1)) * 40),
                      },
                    ]}
                  />
                  <Text style={styles.chartLabel}>
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}
                  </Text>
                </View>
              ))}
            </View>
          </Card>
        </View>

        {/* Filter Chips */}
        <View style={styles.filterSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            <Chip
              label="All"
              selected={filters.period === 'all'}
              onPress={() => handlePeriodFilter('all')}
            />
            <Chip
              label="Today"
              selected={filters.period === 'today'}
              onPress={() => handlePeriodFilter('today')}
            />
            <Chip
              label="Week"
              selected={filters.period === 'week'}
              onPress={() => handlePeriodFilter('week')}
            />
            <Chip
              label="Month"
              selected={filters.period === 'month'}
              onPress={() => handlePeriodFilter('month')}
            />
          </ScrollView>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            {Object.entries(categoryConfig).map(([key, config]) => (
              <Chip
                key={key}
                label={config.label}
                icon={<Text>{config.icon}</Text>}
                selected={filters.categories.includes(key as any)}
                onPress={() => handleCategoryFilter(key as any)}
                variant="category"
                categoryColor={config.color}
                categoryBgColor={config.bgColor}
              />
            ))}
          </ScrollView>
        </View>

        {/* Recent Activities */}
        <Text style={styles.sectionHeader}>Recent Activities</Text>
        <View style={styles.activitiesList}>
          {recentSessions.map((session) => (
            <SessionListItem
              key={session.id}
              title={session.title}
              category={session.category}
              duration={`${session.duration}m`}
              status={session.status}
              pomodoros={session.pomodorosTotal > 1 ? `${session.pomodorosCompleted}/${session.pomodorosTotal}` : undefined}
              tag={session.tags?.[0]}
              onMenuPress={() => {}}
              style={styles.sessionItem}
            />
          ))}
        </View>
      </ScrollView>

      {/* FAB */}
      <View style={styles.fabContainer}>
        <FAB onPress={handleStartPress} icon="play" />
        <Text style={styles.fabLabel}>Start</Text>
      </View>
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
    paddingBottom: 100,
  },
  summaryCard: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    ...typography.h2,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  summaryLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xxs,
  },
  sectionHeader: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statTile: {
    flex: 1,
  },
  chartCard: {
    flex: 1.5,
  },
  chartTitle: {
    ...typography.labelSmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  miniChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 50,
  },
  chartBarContainer: {
    alignItems: 'center',
    flex: 1,
  },
  chartBar: {
    width: 8,
    backgroundColor: colors.primary,
    borderRadius: 4,
    minHeight: 4,
  },
  chartLabel: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
  filterSection: {
    marginVertical: spacing.md,
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  activitiesList: {
    gap: spacing.sm,
  },
  sessionItem: {
    marginBottom: spacing.xs,
  },
  fabContainer: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.xl,
    alignItems: 'center',
  },
  fabLabel: {
    ...typography.labelSmall,
    color: colors.accent,
    marginTop: spacing.xs,
  },
});
