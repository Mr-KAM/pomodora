import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { AppHeader, Chip, SessionListItem, EmptyState, Icon } from '../components';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { useApp } from '../store/AppContext';
import { RootStackParamList, Session } from '../navigation/types';
import { groupSessionsByDate } from '../utils/dateGrouping';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

/**
 * SessionsScreen - Session history list
 * 
 * Shows:
 * - Search bar
 * - Filter chips (Date, Category, Duration)
 * - Advanced Filter button
 * - Sessions grouped by date (Today, Yesterday, etc.)
 * - Swipe actions (Edit, Delete)
 */
export const SessionsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { state, deleteSession } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSort, setActiveSort] = useState<'date' | 'category' | 'duration'>('date');

  // Filter sessions based on search
  const filteredSessions = state.sessions.filter((session) => {
    if (!searchQuery) return true;
    return (
      session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  // Sort sessions
  const sortedSessions = [...filteredSessions].sort((a, b) => {
    switch (activeSort) {
      case 'date':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'category':
        return a.category.localeCompare(b.category);
      case 'duration':
        return b.duration - a.duration;
      default:
        return 0;
    }
  });

  const groupedSessions = groupSessionsByDate(sortedSessions);

  const handleAdvancedFilter = () => {
    navigation.navigate('AdvancedFilter');
  };

  const handleSessionPress = (session: Session) => {
    // Could navigate to session detail
    console.log('Session pressed:', session.id);
  };

  const handleMenuPress = (session: Session) => {
    // Show action sheet
    console.log('Menu pressed:', session.id);
  };

  const renderSectionHeader = ({ section }: { section: { title: string } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
    </View>
  );

  const renderItem = ({ item }: { item: Session }) => (
    <SessionListItem
      title={item.title}
      category={item.category}
      duration={`${item.duration}m`}
      status={item.status}
      pomodoros={
        item.pomodorosTotal > 1
          ? `${item.pomodorosCompleted}/${item.pomodorosTotal}`
          : undefined
      }
      tag={item.tags?.[0]}
      onPress={() => handleSessionPress(item)}
      onMenuPress={() => handleMenuPress(item)}
      style={styles.sessionItem}
    />
  );

  const renderEmpty = () => (
    <EmptyState
      icon="🕐"
      message="No sessions yet. Start focusing!"
      style={styles.emptyState}
    />
  );

  return (
    <View style={styles.container}>
      <AppHeader
        title="Sessions"
        rightIcon={<Icon name="search" size={24} color={colors.textOnPrimary} />}
      />

      <View style={styles.content}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color={colors.textTertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor={colors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Sort Chips */}
        <View style={styles.filterRow}>
          <View style={styles.sortChips}>
            <Chip
              label="Date"
              selected={activeSort === 'date'}
              onPress={() => setActiveSort('date')}
            />
            <Chip
              label="Category"
              selected={activeSort === 'category'}
              onPress={() => setActiveSort('category')}
            />
            <Chip
              label="Duration"
              selected={activeSort === 'duration'}
              onPress={() => setActiveSort('duration')}
            />
          </View>
          <TouchableOpacity
            style={styles.advancedFilter}
            onPress={handleAdvancedFilter}
          >
            <Text style={styles.advancedFilterText}>Advanced Filter</Text>
            <Icon name="filter" size={16} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Sessions List */}
        <SectionList
          sections={groupedSessions}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          stickySectionHeadersEnabled={false}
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
  content: {
    flex: 1,
    padding: spacing.screenPadding,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: spacing.radiusMd,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.sm,
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  sortChips: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  advancedFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.radiusMd,
  },
  advancedFilterText: {
    ...typography.labelSmall,
    color: colors.textOnPrimary,
    marginRight: spacing.xs,
  },
  listContent: {
    paddingBottom: spacing.xxxl,
  },
  sectionHeader: {
    paddingVertical: spacing.sm,
    backgroundColor: colors.background,
  },
  sectionTitle: {
    ...typography.labelMedium,
    color: colors.textSecondary,
  },
  sessionItem: {
    marginBottom: spacing.sm,
  },
  emptyState: {
    marginTop: spacing.xxxl,
  },
});
