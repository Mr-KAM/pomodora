import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { AppHeader, Card, Chip, StatTile, Icon } from '../components';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { useApp } from '../store/AppContext';
import {
  calculateWeeklyStats,
  findBestDay,
  findMostProductiveCategory,
} from '../utils/statsCalculations';
import { formatTotalTime } from '../utils/formatTime';
import { categoryConfig } from '../utils/mockData';

type PeriodFilter = 'week' | 'month' | 'year';

/**
 * StatisticsScreen - Analytics and insights
 * 
 * Shows:
 * - Period selector (Week, Month, Year)
 * - KPI cards (Total Pomodoros, Focus Time, Streak, Daily Average)
 * - Charts section (Pomodoros per Day, Category Distribution, Focus Time Trend)
 * - Insights section (Best Day, Most Productive Category, Recommendations)
 */
export const StatisticsScreen: React.FC = () => {
  const { state } = useApp();
  const [period, setPeriod] = useState<PeriodFilter>('week');

  const weeklyStats = calculateWeeklyStats(state.sessions);
  const bestDay = findBestDay(weeklyStats.pomodorosByDay);
  const mostProductiveCategory = findMostProductiveCategory(weeklyStats.categoryDistribution);

  return (
    <View style={styles.container}>
      <AppHeader title="Statistics" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Period Selector */}
        <View style={styles.periodSelector}>
          <Chip
            label="Week"
            selected={period === 'week'}
            onPress={() => setPeriod('week')}
            style={styles.periodChip}
          />
          <Chip
            label="Month"
            selected={period === 'month'}
            onPress={() => setPeriod('month')}
            style={styles.periodChip}
          />
          <Chip
            label="Year"
            selected={period === 'year'}
            onPress={() => setPeriod('year')}
            style={styles.periodChip}
          />
        </View>

        {/* KPI Cards */}
        <View style={styles.kpiGrid}>
          <Card style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Total Pomodoros</Text>
            <Text style={styles.kpiValue}>{weeklyStats.totalPomodoros}</Text>
          </Card>
          <Card style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Focus Time</Text>
            <Text style={styles.kpiValue}>{formatTotalTime(weeklyStats.focusTime)}</Text>
          </Card>
          <Card style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Streak</Text>
            <Text style={styles.kpiValue}>{weeklyStats.streak} days</Text>
          </Card>
          <Card style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Daily Average</Text>
            <Text style={styles.kpiValue}>{weeklyStats.dailyAverage}</Text>
            <Text style={styles.kpiSubLabel}>Pomodoros</Text>
          </Card>
        </View>

        {/* Charts Section */}
        <Text style={styles.sectionTitle}>Pomodoros Charts</Text>
        <View style={styles.chartsRow}>
          {/* Pomodoros per Day */}
          <Card style={styles.chartCard}>
            <Text style={styles.chartTitle}>Pomodoros{'\n'}per Day</Text>
            <View style={styles.barChart}>
              {weeklyStats.pomodorosByDay.map((count, index) => (
                <View key={index} style={styles.barContainer}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: Math.max(4, (count / Math.max(...weeklyStats.pomodorosByDay, 1)) * 60),
                      },
                    ]}
                  />
                  <Text style={styles.barLabel}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                  </Text>
                </View>
              ))}
            </View>
          </Card>

          {/* Category Distribution */}
          <Card style={styles.chartCard}>
            <Text style={styles.chartTitle}>Category{'\n'}Distribution</Text>
            <View style={styles.donutPlaceholder}>
              <View style={styles.donutCenter}>
                <View style={[styles.donutSegment, { backgroundColor: colors.categoryWork }]} />
                <View style={[styles.donutSegment, { backgroundColor: colors.categoryStudy }]} />
                <View style={[styles.donutSegment, { backgroundColor: colors.categorySport }]} />
                <View style={[styles.donutSegment, { backgroundColor: colors.categoryOther }]} />
              </View>
            </View>
            <View style={styles.legendRow}>
              {Object.entries(categoryConfig).map(([key, config]) => (
                <View key={key} style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: config.color }]} />
                  <Text style={styles.legendText}>
                    {weeklyStats.categoryDistribution[key as keyof typeof weeklyStats.categoryDistribution]}%
                  </Text>
                </View>
              ))}
            </View>
          </Card>

          {/* Focus Time Trend */}
          <Card style={styles.chartCard}>
            <Text style={styles.chartTitle}>Focus Time{'\n'}Trend</Text>
            <View style={styles.trendChart}>
              {/* Simplified trend line visualization */}
              <View style={styles.trendLine} />
            </View>
          </Card>
        </View>

        {/* Insights Section */}
        <Text style={styles.sectionTitle}>Insights</Text>
        <View style={styles.insightsList}>
          <Card style={styles.insightCard}>
            <View style={styles.insightIcon}>
              <Icon name="trophy" size={24} color={colors.warning} />
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightLabel}>Best Day</Text>
              <Text style={styles.insightValue}>
                {bestDay.day} ({bestDay.count} Pomodoros)
              </Text>
            </View>
          </Card>

          <Card style={styles.insightCard}>
            <View style={styles.insightIcon}>
              <Icon name="briefcase" size={24} color={colors.categoryWork} />
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightLabel}>Most Productive Category</Text>
              <Text style={styles.insightValue}>
                {categoryConfig[mostProductiveCategory].label}
              </Text>
            </View>
          </Card>

          <Card style={styles.insightCard}>
            <View style={styles.insightIcon}>
              <Text style={styles.insightEmoji}>💡</Text>
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightLabel}>Recommendation</Text>
              <Text style={styles.insightValue}>
                Take short breaks after 4 Pomodoros
              </Text>
            </View>
          </Card>
        </View>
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
  periodSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: colors.chipDefault,
    borderRadius: spacing.radiusFull,
    padding: spacing.xs,
    marginBottom: spacing.lg,
  },
  periodChip: {
    flex: 1,
    marginHorizontal: spacing.xxs,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  kpiCard: {
    width: '48%',
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  kpiLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  kpiValue: {
    ...typography.h2,
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  kpiSubLabel: {
    ...typography.caption,
    color: colors.textTertiary,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  chartsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  chartCard: {
    flex: 1,
    padding: spacing.md,
    minHeight: 150,
  },
  chartTitle: {
    ...typography.labelSmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  barChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flex: 1,
  },
  barContainer: {
    alignItems: 'center',
  },
  bar: {
    width: 6,
    backgroundColor: colors.primary,
    borderRadius: 3,
    minHeight: 4,
  },
  barLabel: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
    fontSize: 8,
  },
  donutPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutCenter: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 8,
    borderColor: colors.categoryWork,
    backgroundColor: colors.surface,
  },
  donutSegment: {
    position: 'absolute',
    width: 8,
    height: 15,
    borderRadius: 4,
  },
  legendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 2,
  },
  legendText: {
    ...typography.caption,
    color: colors.textTertiary,
    fontSize: 8,
  },
  trendChart: {
    flex: 1,
    justifyContent: 'center',
  },
  trendLine: {
    height: 2,
    backgroundColor: colors.categoryStudy,
    borderRadius: 1,
  },
  insightsList: {
    gap: spacing.sm,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: spacing.radiusMd,
    backgroundColor: colors.chipDefault,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  insightEmoji: {
    fontSize: 24,
  },
  insightContent: {
    flex: 1,
  },
  insightLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  insightValue: {
    ...typography.labelLarge,
    color: colors.textPrimary,
    marginTop: spacing.xxs,
  },
});
