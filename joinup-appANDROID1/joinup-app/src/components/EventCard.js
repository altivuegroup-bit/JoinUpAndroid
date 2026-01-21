import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../utils/theme';
import { useApp } from '../context/AppContext';
import { format, parseISO } from 'date-fns';

const EventCard = ({ event, onPress, variant = 'default', style }) => {
  const { toggleSaveEvent, isEventSaved, isEventJoined } = useApp();
  const saved = isEventSaved(event.id);
  const joined = isEventJoined(event.id);

  const formattedDate = format(parseISO(event.date), 'EEE, MMM d');
  const spotsLeft = event.maxAttendees - event.attendees;

  if (variant === 'featured') {
    return (
      <TouchableOpacity 
        style={[styles.featuredCard, style]} 
        onPress={onPress}
        activeOpacity={0.9}
      >
        <Image source={{ uri: event.image }} style={styles.featuredImage} />
        <View style={styles.featuredOverlay} />
        <View style={styles.featuredContent}>
          <View style={styles.featuredTop}>
            <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(event.category) }]}>
              <Text style={styles.categoryText}>{event.category}</Text>
            </View>
            <TouchableOpacity 
              style={styles.saveButton}
              onPress={() => toggleSaveEvent(event.id)}
            >
              <Ionicons 
                name={saved ? 'bookmark' : 'bookmark-outline'} 
                size={24} 
                color={Colors.white} 
              />
            </TouchableOpacity>
          </View>
          <View style={styles.featuredBottom}>
            <Text style={styles.featuredTitle} numberOfLines={2}>{event.title}</Text>
            <View style={styles.featuredMeta}>
              <View style={styles.metaItem}>
                <Ionicons name="calendar-outline" size={16} color={Colors.white} />
                <Text style={styles.featuredMetaText}>{formattedDate} • {event.time}</Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="location-outline" size={16} color={Colors.white} />
                <Text style={styles.featuredMetaText} numberOfLines={1}>{event.location}</Text>
              </View>
            </View>
            <View style={styles.featuredFooter}>
              <View style={styles.attendeesRow}>
                <View style={styles.avatarStack}>
                  {[1, 2, 3].map((_, i) => (
                    <View key={i} style={[styles.miniAvatar, { marginLeft: i * -8 }]}>
                      <Image 
                        source={{ uri: `https://i.pravatar.cc/40?img=${i + 10}` }} 
                        style={styles.miniAvatarImage} 
                      />
                    </View>
                  ))}
                </View>
                <Text style={styles.attendeesText}>+{event.attendees} going</Text>
              </View>
              {joined && (
                <View style={styles.joinedBadge}>
                  <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
                  <Text style={styles.joinedText}>Joined</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  if (variant === 'compact') {
    return (
      <TouchableOpacity 
        style={[styles.compactCard, style]} 
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Image source={{ uri: event.image }} style={styles.compactImage} />
        <View style={styles.compactContent}>
          <View style={styles.compactHeader}>
            <Text style={styles.compactCategory}>{event.category}</Text>
            {event.isOnline && (
              <View style={styles.onlineBadge}>
                <Ionicons name="videocam" size={12} color={Colors.primary} />
                <Text style={styles.onlineText}>Online</Text>
              </View>
            )}
          </View>
          <Text style={styles.compactTitle} numberOfLines={2}>{event.title}</Text>
          <Text style={styles.compactDate}>{formattedDate} • {event.time}</Text>
          <View style={styles.compactFooter}>
            <Text style={styles.compactAttendees}>{event.attendees} going</Text>
            <Text style={styles.compactPrice}>{event.price}</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.compactSaveButton}
          onPress={() => toggleSaveEvent(event.id)}
        >
          <Ionicons 
            name={saved ? 'bookmark' : 'bookmark-outline'} 
            size={20} 
            color={saved ? Colors.primary : Colors.gray400} 
          />
        </TouchableOpacity>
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
        <Image source={{ uri: event.image }} style={styles.image} />
        <View style={styles.imageOverlay}>
          <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(event.category) }]}>
            <Text style={styles.categoryText}>{event.category}</Text>
          </View>
          <TouchableOpacity 
            style={styles.saveButtonDefault}
            onPress={() => toggleSaveEvent(event.id)}
          >
            <Ionicons 
              name={saved ? 'bookmark' : 'bookmark-outline'} 
              size={22} 
              color={saved ? Colors.primary : Colors.white} 
            />
          </TouchableOpacity>
        </View>
        {event.isOnline && (
          <View style={styles.onlineBadgeAbsolute}>
            <Ionicons name="videocam" size={14} color={Colors.white} />
            <Text style={styles.onlineBadgeText}>Online</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{event.title}</Text>
        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={16} color={Colors.textSecondary} />
          <Text style={styles.metaText}>{formattedDate} • {event.time}</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={16} color={Colors.textSecondary} />
          <Text style={styles.metaText} numberOfLines={1}>{event.location}</Text>
        </View>
        <View style={styles.footer}>
          <View style={styles.attendeesInfo}>
            <View style={styles.avatarStackSmall}>
              {[1, 2, 3].map((_, i) => (
                <View key={i} style={[styles.tinyAvatar, { marginLeft: i * -6 }]}>
                  <Image 
                    source={{ uri: `https://i.pravatar.cc/30?img=${i + 15}` }} 
                    style={styles.tinyAvatarImage} 
                  />
                </View>
              ))}
            </View>
            <Text style={styles.spotsText}>
              {spotsLeft > 0 ? `${spotsLeft} spots left` : 'Full'}
            </Text>
          </View>
          <View style={styles.priceTag}>
            <Text style={styles.priceText}>{event.price}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const getCategoryColor = (category) => {
  const colors = {
    'Music': Colors.categoryMusic,
    'Sports': Colors.categorySports,
    'Food & Drink': Colors.categoryFood,
    'Art': Colors.categoryArt,
    'Tech': Colors.categoryTech,
    'Social': Colors.categorySocial,
    'Outdoors': Colors.categoryOutdoors,
    'Education': Colors.categoryEducation,
  };
  return colors[category] || Colors.primary;
};

const styles = StyleSheet.create({
  // Featured Card Styles
  featuredCard: {
    width: 300,
    height: 380,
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
    backgroundColor: 'rgba(0,0,0,0.4)',
    background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)',
  },
  featuredContent: {
    flex: 1,
    justifyContent: 'space-between',
    padding: Spacing.md,
  },
  featuredTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  saveButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredBottom: {
    gap: Spacing.sm,
  },
  featuredTitle: {
    ...Typography.h3,
    color: Colors.white,
    marginBottom: Spacing.xs,
  },
  featuredMeta: {
    gap: Spacing.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  featuredMetaText: {
    ...Typography.small,
    color: Colors.white,
    opacity: 0.9,
  },
  featuredFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  attendeesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  avatarStack: {
    flexDirection: 'row',
  },
  miniAvatar: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    borderColor: Colors.white,
    overflow: 'hidden',
  },
  miniAvatarImage: {
    width: '100%',
    height: '100%',
  },
  attendeesText: {
    ...Typography.small,
    color: Colors.white,
    fontWeight: '600',
  },
  joinedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs,
    borderRadius: BorderRadius.full,
  },
  joinedText: {
    ...Typography.caption,
    color: Colors.success,
    fontWeight: '600',
  },

  // Compact Card Styles
  compactCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
    ...Shadows.sm,
  },
  compactImage: {
    width: 100,
    height: 100,
  },
  compactContent: {
    flex: 1,
    padding: Spacing.sm,
    justifyContent: 'space-between',
  },
  compactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  compactCategory: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: Colors.primaryMuted,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  onlineText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '500',
  },
  compactTitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
  },
  compactDate: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  compactFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  compactAttendees: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  compactPrice: {
    ...Typography.small,
    color: Colors.primary,
    fontWeight: '600',
  },
  compactSaveButton: {
    padding: Spacing.sm,
    justifyContent: 'center',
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
    height: 180,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: Spacing.sm,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs,
    borderRadius: BorderRadius.full,
  },
  categoryText: {
    ...Typography.caption,
    color: Colors.white,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  saveButtonDefault: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineBadgeAbsolute: {
    position: 'absolute',
    bottom: Spacing.sm,
    left: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.secondary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs,
    borderRadius: BorderRadius.full,
  },
  onlineBadgeText: {
    ...Typography.caption,
    color: Colors.white,
    fontWeight: '500',
  },
  content: {
    padding: Spacing.md,
  },
  title: {
    ...Typography.h4,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.xxs,
  },
  metaText: {
    ...Typography.small,
    color: Colors.textSecondary,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  attendeesInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  avatarStackSmall: {
    flexDirection: 'row',
  },
  tinyAvatar: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    borderColor: Colors.white,
    overflow: 'hidden',
  },
  tinyAvatarImage: {
    width: '100%',
    height: '100%',
  },
  spotsText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  priceTag: {
    backgroundColor: Colors.primaryMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs,
    borderRadius: BorderRadius.sm,
  },
  priceText: {
    ...Typography.small,
    color: Colors.primary,
    fontWeight: '600',
  },
});

export default EventCard;
