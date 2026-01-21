import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity,
  FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../utils/theme';
import { useApp } from '../context/AppContext';
import { categories } from '../data/mockData';
import { EventCard, CategoryPill, SearchBar, SectionHeader } from '../components';

const ExploreScreen = ({ navigation, route }) => {
  const { 
    filteredEvents, 
    searchQuery, 
    setSearchQuery,
    selectedCategory,
    setSelectedCategory
  } = useApp();

  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const [sortBy, setSortBy] = useState('date'); // 'date', 'popularity', 'distance'

  useEffect(() => {
    if (route.params?.categoryId) {
      setSelectedCategory(route.params.categoryId);
    }
  }, [route.params?.categoryId]);

  const handleEventPress = (event) => {
    navigation.navigate('EventDetail', { eventId: event.id });
  };

  const handleCategoryPress = (categoryId) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  const sortedEvents = [...filteredEvents].sort((a, b) => {
    switch (sortBy) {
      case 'popularity':
        return b.attendees - a.attendees;
      case 'date':
      default:
        return new Date(a.date) - new Date(b.date);
    }
  });

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      {/* Search Bar */}
      <View style={styles.searchSection}>
        <SearchBar 
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search events..."
          showFilter={false}
        />
      </View>

      {/* Categories */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesScroll}
      >
        <CategoryPill 
          category={{ id: null, name: 'All', icon: 'apps', color: Colors.primary }}
          isSelected={selectedCategory === null}
          onPress={() => handleCategoryPress(null)}
        />
        {categories.map((category) => (
          <CategoryPill 
            key={category.id}
            category={category}
            isSelected={selectedCategory === category.id}
            onPress={() => handleCategoryPress(category.id)}
          />
        ))}
      </ScrollView>

      {/* Filters and Sort */}
      <View style={styles.filtersRow}>
        <Text style={styles.resultsCount}>
          {sortedEvents.length} events found
        </Text>
        <View style={styles.filterActions}>
          <TouchableOpacity 
            style={styles.sortButton}
            onPress={() => {
              const options = ['date', 'popularity'];
              const currentIndex = options.indexOf(sortBy);
              const nextIndex = (currentIndex + 1) % options.length;
              setSortBy(options[nextIndex]);
            }}
          >
            <Ionicons name="swap-vertical" size={18} color={Colors.textSecondary} />
            <Text style={styles.sortText}>
              {sortBy === 'date' ? 'Date' : 'Popular'}
            </Text>
          </TouchableOpacity>
          <View style={styles.viewToggle}>
            <TouchableOpacity 
              style={[styles.viewButton, viewMode === 'list' && styles.viewButtonActive]}
              onPress={() => setViewMode('list')}
            >
              <Ionicons 
                name="list" 
                size={18} 
                color={viewMode === 'list' ? Colors.primary : Colors.gray400} 
              />
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.viewButton, viewMode === 'grid' && styles.viewButtonActive]}
              onPress={() => setViewMode('grid')}
            >
              <Ionicons 
                name="grid" 
                size={18} 
                color={viewMode === 'grid' ? Colors.primary : Colors.gray400} 
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  const renderEvent = ({ item }) => (
    <EventCard 
      event={item}
      variant={viewMode === 'list' ? 'compact' : 'default'}
      onPress={() => handleEventPress(item)}
      style={viewMode === 'grid' ? styles.gridItem : undefined}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.titleBar}>
        <Text style={styles.screenTitle}>Explore</Text>
        <TouchableOpacity 
          style={styles.mapButton}
          onPress={() => navigation.navigate('MapTab')}
        >
          <Ionicons name="map-outline" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={sortedEvents}
        renderItem={renderEvent}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={viewMode}
        columnWrapperStyle={viewMode === 'grid' ? styles.gridRow : undefined}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={64} color={Colors.gray300} />
            <Text style={styles.emptyTitle}>No events found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search or filters
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  titleBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  screenTitle: {
    ...Typography.h1,
    color: Colors.text,
  },
  mapButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primaryMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContainer: {
    marginBottom: Spacing.md,
  },
  searchSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  categoriesScroll: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  filtersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  resultsCount: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  filterActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    backgroundColor: Colors.gray50,
    borderRadius: BorderRadius.sm,
  },
  sortText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.gray50,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },
  viewButton: {
    padding: Spacing.xs,
    paddingHorizontal: Spacing.sm,
  },
  viewButtonActive: {
    backgroundColor: Colors.white,
    ...Shadows.sm,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  gridRow: {
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    marginBottom: Spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxxl,
  },
  emptyTitle: {
    ...Typography.h4,
    color: Colors.textSecondary,
    marginTop: Spacing.md,
  },
  emptySubtitle: {
    ...Typography.body,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
});

export default ExploreScreen;
