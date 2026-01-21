import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../utils/theme';
import { useApp } from '../context/AppContext';

const CommunityCard = ({ community, onPress, variant = 'default', style }) => {
  const { toggleJoinCommunity, isCommunityJoined } = useApp();
  const joined = isCommunityJoined(community.id);

  const formatMemberCount = (count) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  if (variant === 'compact') {
    return (
      <TouchableOpacity 
        style={[styles.compactCard, style]} 
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Image source={{ uri: community.image }} style={styles.compactImage} />
        <View style={styles.compactContent}>
          <View style={styles.compactHeader}>
            <Text style={styles.compactName} numberOfLines={1}>{community.name}</Text>
            {community.isVerified && (
              <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />
            )}
          </View>
          <Text style={styles.compactStats}>
            {formatMemberCount(community.memberCount)} members • {community.eventCount} events
          </Text>
        </View>
        <TouchableOpacity 
          style={[styles.compactJoinButton, joined && styles.compactJoinedButton]}
          onPress={() => toggleJoinCommunity(community.id)}
        >
          <Text style={[styles.compactJoinText, joined && styles.compactJoinedText]}>
            {joined ? 'Joined' : 'Join'}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }

  if (variant === 'featured') {
    return (
      <TouchableOpacity 
        style={[styles.featuredCard, style]} 
        onPress={onPress}
        activeOpacity={0.9}
      >
        <Image source={{ uri: community.image }} style={styles.featuredImage} />
        <View style={styles.featuredOverlay} />
        <View style={styles.featuredContent}>
          <View style={styles.featuredBadgeRow}>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryTagText}>{community.category}</Text>
            </View>
            {community.isVerified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={16} color={Colors.white} />
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            )}
          </View>
          <View style={styles.featuredBottom}>
            <Text style={styles.featuredName}>{community.name}</Text>
            <Text style={styles.featuredDescription} numberOfLines={2}>
              {community.description}
            </Text>
            <View style={styles.featuredStats}>
              <View style={styles.statItem}>
                <Ionicons name="people" size={16} color={Colors.white} />
                <Text style={styles.statText}>{formatMemberCount(community.memberCount)}</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Ionicons name="calendar" size={16} color={Colors.white} />
                <Text style={styles.statText}>{community.eventCount} events</Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  // Default card
  return (
    <TouchableOpacity 
      style={[styles.card, style]} 
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: community.image }} style={styles.image} />
        {community.isVerified && (
          <View style={styles.verifiedBadgeAbsolute}>
            <Ionicons name="checkmark-circle" size={14} color={Colors.primary} />
          </View>
        )}
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>{community.name}</Text>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryPillText}>{community.category}</Text>
          </View>
        </View>
        <Text style={styles.description} numberOfLines={2}>
          {community.description}
        </Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Ionicons name="people-outline" size={18} color={Colors.textSecondary} />
            <Text style={styles.statValue}>{formatMemberCount(community.memberCount)}</Text>
            <Text style={styles.statLabel}>members</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="calendar-outline" size={18} color={Colors.textSecondary} />
            <Text style={styles.statValue}>{community.eventCount}</Text>
            <Text style={styles.statLabel}>events</Text>
          </View>
        </View>
        <View style={styles.tagsRow}>
          {community.tags.slice(0, 3).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>#{tag}</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity 
          style={[styles.joinButton, joined && styles.joinedButton]}
          onPress={() => toggleJoinCommunity(community.id)}
          activeOpacity={0.8}
        >
          {joined ? (
            <>
              <Ionicons name="checkmark" size={18} color={Colors.primary} />
              <Text style={styles.joinedButtonText}>Joined</Text>
            </>
          ) : (
            <>
              <Ionicons name="add" size={18} color={Colors.white} />
              <Text style={styles.joinButtonText}>Join Community</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Featured Card Styles
  featuredCard: {
    width: 280,
    height: 320,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginRight: Spacing.md,
    ...Shadows.lg,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  featuredContent: {
    flex: 1,
    justifyContent: 'space-between',
    padding: Spacing.md,
  },
  featuredBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  categoryTag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs,
    borderRadius: BorderRadius.full,
  },
  categoryTagText: {
    ...Typography.caption,
    color: Colors.white,
    fontWeight: '600',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs,
    borderRadius: BorderRadius.full,
  },
  verifiedText: {
    ...Typography.caption,
    color: Colors.white,
    fontWeight: '500',
  },
  featuredBottom: {
    gap: Spacing.xs,
  },
  featuredName: {
    ...Typography.h3,
    color: Colors.white,
  },
  featuredDescription: {
    ...Typography.small,
    color: Colors.white,
    opacity: 0.9,
  },
  featuredStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    ...Typography.small,
    color: Colors.white,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 14,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: Spacing.sm,
  },

  // Compact Card Styles
  compactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
    ...Shadows.sm,
  },
  compactImage: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.md,
  },
  compactContent: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  compactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  compactName: {
    ...Typography.bodyMedium,
    color: Colors.text,
    flex: 1,
  },
  compactStats: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  compactJoinButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  compactJoinedButton: {
    backgroundColor: Colors.primaryMuted,
  },
  compactJoinText: {
    ...Typography.small,
    color: Colors.white,
    fontWeight: '600',
  },
  compactJoinedText: {
    color: Colors.primary,
  },

  // Default Card Styles
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.md,
    ...Shadows.md,
  },
  imageContainer: {
    height: 140,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  verifiedBadgeAbsolute: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.white,
    width: 28,
    height: 28,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  name: {
    ...Typography.h4,
    color: Colors.text,
    flex: 1,
    marginRight: Spacing.sm,
  },
  categoryPill: {
    backgroundColor: Colors.gray100,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs,
    borderRadius: BorderRadius.full,
  },
  categoryPillText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  description: {
    ...Typography.small,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.xl,
    marginBottom: Spacing.sm,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    ...Typography.bodyMedium,
    color: Colors.text,
  },
  statLabel: {
    ...Typography.small,
    color: Colors.textMuted,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  tag: {
    backgroundColor: Colors.gray50,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs,
    borderRadius: BorderRadius.full,
  },
  tagText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
  },
  joinedButton: {
    backgroundColor: Colors.primaryMuted,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  joinButtonText: {
    ...Typography.button,
    color: Colors.white,
  },
  joinedButtonText: {
    ...Typography.button,
    color: Colors.primary,
  },
});

export default CommunityCard;
