import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  Image, 
  TouchableOpacity,
  Share,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../utils/theme';
import { useApp } from '../context/AppContext';
import { Button } from '../components';
import { format, parseISO } from 'date-fns';

const EventDetailScreen = ({ navigation, route }) => {
  const { eventId } = route.params;
  const { 
    getEventById, 
    toggleSaveEvent, 
    toggleJoinEvent, 
    isEventSaved, 
    isEventJoined 
  } = useApp();

  const event = getEventById(eventId);
  const saved = isEventSaved(eventId);
  const joined = isEventJoined(eventId);

  if (!event) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.notFound}>
          <Ionicons name="alert-circle-outline" size={64} color={Colors.gray300} />
          <Text style={styles.notFoundText}>Event not found</Text>
          <Button title="Go Back" onPress={() => navigation.goBack()} />
        </View>
      </SafeAreaView>
    );
  }

  const formattedDate = format(parseISO(event.date), 'EEEE, MMMM d, yyyy');
  const spotsLeft = event.maxAttendees - event.attendees;
  const progressPercent = (event.attendees / event.maxAttendees) * 100;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out "${event.title}" on JoinUp! ${event.date} at ${event.location}`,
        title: event.title,
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  const handleJoin = () => {
    if (joined) {
      Alert.alert(
        'Leave Event',
        'Are you sure you want to leave this event?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Leave', style: 'destructive', onPress: () => toggleJoinEvent(eventId) }
        ]
      );
    } else {
      toggleJoinEvent(eventId);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Header Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: event.image }} style={styles.image} />
          <View style={styles.imageOverlay} />
          
          {/* Navigation */}
          <View style={styles.navBar}>
            <TouchableOpacity 
              style={styles.navButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color={Colors.white} />
            </TouchableOpacity>
            <View style={styles.navActions}>
              <TouchableOpacity 
                style={styles.navButton}
                onPress={() => toggleSaveEvent(eventId)}
              >
                <Ionicons 
                  name={saved ? 'bookmark' : 'bookmark-outline'} 
                  size={24} 
                  color={Colors.white} 
                />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.navButton}
                onPress={handleShare}
              >
                <Ionicons name="share-outline" size={24} color={Colors.white} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Category Badge */}
          <View style={styles.imageBadges}>
            <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(event.category) }]}>
              <Text style={styles.categoryText}>{event.category}</Text>
            </View>
            {event.isOnline && (
              <View style={styles.onlineBadge}>
                <Ionicons name="videocam" size={14} color={Colors.white} />
                <Text style={styles.onlineText}>Online Event</Text>
              </View>
            )}
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title and Host */}
          <Text style={styles.title}>{event.title}</Text>
          
          <TouchableOpacity style={styles.hostRow}>
            <Image source={{ uri: event.hostAvatar }} style={styles.hostAvatar} />
            <View style={styles.hostInfo}>
              <Text style={styles.hostedBy}>Hosted by</Text>
              <Text style={styles.hostName}>{event.hostName}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray400} />
          </TouchableOpacity>

          {/* Event Details */}
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <View style={[styles.detailIcon, { backgroundColor: Colors.primaryMuted }]}>
                <Ionicons name="calendar" size={20} color={Colors.primary} />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Date & Time</Text>
                <Text style={styles.detailValue}>{formattedDate}</Text>
                <Text style={styles.detailSubvalue}>{event.time}</Text>
              </View>
            </View>

            <View style={styles.detailDivider} />

            <View style={styles.detailRow}>
              <View style={[styles.detailIcon, { backgroundColor: Colors.secondaryMuted }]}>
                <Ionicons name="location" size={20} color={Colors.secondary} />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue}>{event.location}</Text>
                <Text style={styles.detailSubvalue}>{event.address}</Text>
              </View>
              {!event.isOnline && (
                <TouchableOpacity style={styles.mapPreview}>
                  <Ionicons name="map" size={18} color={Colors.primary} />
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.detailDivider} />

            <View style={styles.detailRow}>
              <View style={[styles.detailIcon, { backgroundColor: Colors.accentLight + '30' }]}>
                <Ionicons name="ticket" size={20} color={Colors.accent} />
              </View>
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Price</Text>
                <Text style={styles.detailValue}>{event.price}</Text>
              </View>
            </View>
          </View>

          {/* Attendees */}
          <View style={styles.attendeesSection}>
            <View style={styles.attendeesHeader}>
              <Text style={styles.sectionTitle}>Attendees</Text>
              <Text style={styles.attendeesCount}>
                {event.attendees} / {event.maxAttendees}
              </Text>
            </View>
            
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
            </View>
            
            <View style={styles.attendeesInfo}>
              <View style={styles.avatarRow}>
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <Image 
                    key={i}
                    source={{ uri: `https://i.pravatar.cc/50?img=${i + 20}` }} 
                    style={[styles.attendeeAvatar, { marginLeft: i * -10 }]}
                  />
                ))}
                <View style={[styles.moreAttendees, { marginLeft: -10 }]}>
                  <Text style={styles.moreAttendeesText}>+{event.attendees - 5}</Text>
                </View>
              </View>
              <Text style={styles.spotsText}>
                {spotsLeft > 0 ? `${spotsLeft} spots left` : 'Event is full'}
              </Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>About Event</Text>
            <Text style={styles.description}>{event.description}</Text>
          </View>

          {/* Tags */}
          <View style={styles.tagsSection}>
            {event.tags.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>{event.price}</Text>
        </View>
        <Button 
          title={joined ? 'Leave Event' : 'Join Event'}
          variant={joined ? 'outline' : 'primary'}
          icon={joined ? 'checkmark-circle' : 'add-circle'}
          onPress={handleJoin}
          style={styles.joinButton}
          disabled={!joined && spotsLeft === 0}
        />
      </View>
    </SafeAreaView>
  );
};

const getCategoryColor = (category) => {
  const colors = {
    'Music': '#FF6B6B',
    'Sports': '#4ECDC4',
    'Food & Drink': '#FFE66D',
    'Art': '#C44DFF',
    'Tech': '#00B4D8',
    'Social': '#FF8C42',
    'Outdoors': '#95D5B2',
    'Education': '#7B68EE',
  };
  return colors[category] || Colors.primary;
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  notFoundText: {
    ...Typography.h4,
    color: Colors.textSecondary,
  },
  imageContainer: {
    height: 280,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  navBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
  },
  navButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  imageBadges: {
    position: 'absolute',
    bottom: Spacing.md,
    left: Spacing.md,
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  categoryText: {
    ...Typography.small,
    color: Colors.white,
    fontWeight: '600',
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.secondary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  onlineText: {
    ...Typography.caption,
    color: Colors.white,
    fontWeight: '500',
  },
  content: {
    padding: Spacing.lg,
    backgroundColor: Colors.background,
    borderTopLeftRadius: BorderRadius.xxl,
    borderTopRightRadius: BorderRadius.xxl,
    marginTop: -Spacing.lg,
  },
  title: {
    ...Typography.h2,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    ...Shadows.sm,
  },
  hostAvatar: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.full,
  },
  hostInfo: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  hostedBy: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  hostName: {
    ...Typography.bodyMedium,
    color: Colors.text,
  },
  detailsCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.sm,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailContent: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  detailLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  detailValue: {
    ...Typography.bodyMedium,
    color: Colors.text,
  },
  detailSubvalue: {
    ...Typography.small,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  detailDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  mapPreview: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.primaryMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attendeesSection: {
    marginBottom: Spacing.lg,
  },
  attendeesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.text,
  },
  attendeesCount: {
    ...Typography.bodyMedium,
    color: Colors.primary,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.gray100,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
  },
  attendeesInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendeeAvatar: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  moreAttendees: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.gray200,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  moreAttendeesText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  spotsText: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  descriptionSection: {
    marginBottom: Spacing.lg,
  },
  description: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
    lineHeight: 24,
  },
  tagsSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginBottom: Spacing.xxl,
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
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    ...Shadows.lg,
  },
  priceContainer: {
    marginRight: Spacing.lg,
  },
  priceLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  priceValue: {
    ...Typography.h3,
    color: Colors.text,
  },
  joinButton: {
    flex: 1,
  },
});

export default EventDetailScreen;
