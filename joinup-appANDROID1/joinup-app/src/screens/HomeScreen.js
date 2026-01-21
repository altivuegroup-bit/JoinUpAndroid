import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  StatusBar, 
  TouchableOpacity,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../utils/theme';
import { useApp } from '../context/AppContext';
import { categories } from '../data/mockData';
import { EventCard, CommunityCard, CategoryPill, SearchBar, SectionHeader } from '../components';

const HomeScreen = ({ navigation }) => {
  const { 
    user, 
    getFeaturedEvents, 
    getUpcomingEvents, 
    communities,
    searchQuery,
    setSearchQuery,
    unreadNotificationCount 
  } = useApp();

  const featuredEvents = getFeaturedEvents();
  const upcomingEvents = getUpcomingEvents();
  const popularCommunities = communities.slice(0, 4);

  const handleEventPress = (event) => {
    navigation.navigate('EventDetail', { eventId: event.id });
  };

  const handleCommunityPress = (community) => {
    navigation.navigate('CommunityDetail', { communityId: community.id });
  };

  const handleCategoryPress = (category) => {
    navigation.navigate('Explore', { categoryId: category.id });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Hello, {user.name.split(' ')[0]}! 👋</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location" size={16} color={Colors.primary} />
              <Text style={styles.location}>{user.location}</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => navigation.navigate('Notifications')}
            >
              <Ionicons name="notifications-outline" size={24} color={Colors.text} />
              {unreadNotificationCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unreadNotificationCount}</Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.avatarButton}
              onPress={() => navigation.navigate('ProfileTab')}
            >
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchSection}>
          <SearchBar 
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFilterPress={() => navigation.navigate('Search')}
          />
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <SectionHeader 
            title="Categories" 
            actionText="See all"
            onActionPress={() => navigation.navigate('ExploreTab')}
          />
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((category) => (
              <CategoryPill 
                key={category.id}
                category={category}
                variant="icon"
                onPress={() => handleCategoryPress(category)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Featured Events */}
        <View style={styles.featuredSection}>
          <SectionHeader 
            title="Featured Events" 
            subtitle="Don't miss out!"
            actionText="See all"
            onActionPress={() => navigation.navigate('ExploreTab')}
          />
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredScroll}
          >
            {featuredEvents.map((event) => (
              <EventCard 
                key={event.id}
                event={event}
                variant="featured"
                onPress={() => handleEventPress(event)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Upcoming Events */}
        <View style={styles.upcomingSection}>
          <SectionHeader 
            title="Upcoming Near You" 
            subtitle="Happening soon"
            actionText="See all"
            onActionPress={() => navigation.navigate('ExploreTab')}
          />
          {upcomingEvents.slice(0, 3).map((event) => (
            <EventCard 
              key={event.id}
              event={event}
              variant="compact"
              onPress={() => handleEventPress(event)}
            />
          ))}
        </View>

        {/* Popular Communities */}
        <View style={styles.communitiesSection}>
          <SectionHeader 
            title="Popular Communities" 
            subtitle="Join and connect"
            actionText="See all"
            onActionPress={() => navigation.navigate('CommunitiesTab')}
          />
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.communitiesScroll}
          >
            {popularCommunities.map((community) => (
              <CommunityCard 
                key={community.id}
                community={community}
                variant="featured"
                onPress={() => handleCommunityPress(community)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('CreateEvent')}
            activeOpacity={0.8}
          >
            <View style={[styles.quickActionIcon, { backgroundColor: Colors.primaryMuted }]}>
              <Ionicons name="add-circle" size={28} color={Colors.primary} />
            </View>
            <View style={styles.quickActionContent}>
              <Text style={styles.quickActionTitle}>Create Event</Text>
              <Text style={styles.quickActionSubtitle}>Host your own event</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={Colors.gray300} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('MapTab')}
            activeOpacity={0.8}
          >
            <View style={[styles.quickActionIcon, { backgroundColor: Colors.secondaryMuted }]}>
              <Ionicons name="map" size={28} color={Colors.secondary} />
            </View>
            <View style={styles.quickActionContent}>
              <Text style={styles.quickActionTitle}>Explore Map</Text>
              <Text style={styles.quickActionSubtitle}>Find events nearby</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={Colors.gray300} />
          </TouchableOpacity>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    ...Typography.h2,
    color: Colors.text,
    marginBottom: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  location: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.gray50,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 18,
    height: 18,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.error,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    ...Typography.caption,
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  avatarButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  searchSection: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  categoriesSection: {
    paddingTop: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  categoriesScroll: {
    paddingRight: Spacing.lg,
  },
  featuredSection: {
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  featuredScroll: {
    paddingRight: Spacing.lg,
  },
  upcomingSection: {
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  communitiesSection: {
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  communitiesScroll: {
    paddingRight: Spacing.lg,
  },
  quickActions: {
    paddingTop: Spacing.xl,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  quickActionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
    ...Shadows.sm,
  },
  quickActionIcon: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActionContent: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  quickActionTitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
  },
  quickActionSubtitle: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  bottomPadding: {
    height: Spacing.xl,
  },
});

export default HomeScreen;
