import React, { useState } from 'react';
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
import { Colors, Typography, Spacing, BorderRadius } from '../utils/theme';
import { useApp } from '../context/AppContext';
import { CommunityCard, SearchBar, SectionHeader } from '../components';

const CommunitiesScreen = ({ navigation }) => {
  const { communities, joinedCommunities, isCommunityJoined } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('discover'); // 'discover' or 'joined'

  const filteredCommunities = communities.filter(community =>
    community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    community.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const myCommunities = communities.filter(c => isCommunityJoined(c.id));
  const discoverCommunities = communities.filter(c => !isCommunityJoined(c.id));

  const handleCommunityPress = (community) => {
    navigation.navigate('CommunityDetail', { communityId: community.id });
  };

  const renderCommunity = ({ item }) => (
    <CommunityCard 
      community={item}
      onPress={() => handleCommunityPress(item)}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Communities</Text>
        <TouchableOpacity 
          style={styles.createButton}
          onPress={() => navigation.navigate('CreateCommunity')}
        >
          <Ionicons name="add" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <SearchBar 
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search communities..."
          showFilter={false}
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'discover' && styles.activeTab]}
          onPress={() => setActiveTab('discover')}
        >
          <Ionicons 
            name="compass-outline" 
            size={20} 
            color={activeTab === 'discover' ? Colors.primary : Colors.textMuted} 
          />
          <Text style={[styles.tabText, activeTab === 'discover' && styles.activeTabText]}>
            Discover
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'joined' && styles.activeTab]}
          onPress={() => setActiveTab('joined')}
        >
          <Ionicons 
            name="people-outline" 
            size={20} 
            color={activeTab === 'joined' ? Colors.primary : Colors.textMuted} 
          />
          <Text style={[styles.tabText, activeTab === 'joined' && styles.activeTabText]}>
            My Communities ({myCommunities.length})
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'discover' ? (
        <FlatList
          data={searchQuery ? filteredCommunities : discoverCommunities}
          renderItem={renderCommunity}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            searchQuery ? null : (
              <View style={styles.featuredSection}>
                <SectionHeader 
                  title="Featured Communities" 
                  subtitle="Popular this week"
                />
                <ScrollView 
                  horizontal 
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.featuredScroll}
                >
                  {communities.filter(c => c.isVerified).slice(0, 3).map((community) => (
                    <CommunityCard 
                      key={community.id}
                      community={community}
                      variant="featured"
                      onPress={() => handleCommunityPress(community)}
                    />
                  ))}
                </ScrollView>
                <Text style={styles.allCommunitiesTitle}>All Communities</Text>
              </View>
            )
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="people-outline" size={64} color={Colors.gray300} />
              <Text style={styles.emptyTitle}>No communities found</Text>
              <Text style={styles.emptySubtitle}>
                Try adjusting your search
              </Text>
            </View>
          }
        />
      ) : (
        <FlatList
          data={myCommunities}
          renderItem={({ item }) => (
            <CommunityCard 
              community={item}
              variant="compact"
              onPress={() => handleCommunityPress(item)}
            />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="people-outline" size={64} color={Colors.gray300} />
              <Text style={styles.emptyTitle}>No communities joined yet</Text>
              <Text style={styles.emptySubtitle}>
                Discover communities and start connecting
              </Text>
              <TouchableOpacity 
                style={styles.discoverButton}
                onPress={() => setActiveTab('discover')}
              >
                <Text style={styles.discoverButtonText}>Discover Communities</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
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
  createButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.gray50,
    borderRadius: BorderRadius.lg,
  },
  activeTab: {
    backgroundColor: Colors.primaryMuted,
  },
  tabText: {
    ...Typography.bodyMedium,
    color: Colors.textMuted,
  },
  activeTabText: {
    color: Colors.primary,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  featuredSection: {
    marginBottom: Spacing.md,
  },
  featuredScroll: {
    marginBottom: Spacing.lg,
  },
  allCommunitiesTitle: {
    ...Typography.h4,
    color: Colors.text,
    marginBottom: Spacing.md,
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
    textAlign: 'center',
  },
  discoverButton: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
  },
  discoverButtonText: {
    ...Typography.button,
    color: Colors.white,
  },
});

export default CommunitiesScreen;
