import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../utils/theme';
import { useApp } from '../context/AppContext';
import { EventCard } from '../components';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 60;

const MapScreen = ({ navigation }) => {
  const { events, getNearbyEvents } = useApp();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const scrollRef = useRef(null);

  const nearbyEvents = events.filter(e => !e.isOnline && e.coordinates);

  const handleEventPress = (event) => {
    navigation.navigate('EventDetail', { eventId: event.id });
  };

  const handleMarkerPress = (event, index) => {
    setSelectedEvent(event);
    scrollRef.current?.scrollTo({ x: index * (CARD_WIDTH + 20), animated: true });
  };

  // Mock map view - in production, you'd use react-native-maps
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.screenTitle}>Events Near You</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={22} color={Colors.text} />
        </TouchableOpacity>
      </View>

      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800' }}
          style={styles.mapImage}
        />
        <View style={styles.mapOverlay}>
          <Text style={styles.mapPlaceholderText}>🗺️</Text>
          <Text style={styles.mapPlaceholderSubtext}>
            Map would display here with react-native-maps
          </Text>
        </View>

        {/* Mock markers */}
        {nearbyEvents.slice(0, 5).map((event, index) => {
          const positions = [
            { top: '30%', left: '20%' },
            { top: '45%', left: '60%' },
            { top: '55%', left: '35%' },
            { top: '25%', left: '75%' },
            { top: '65%', left: '55%' },
          ];
          const pos = positions[index];
          
          return (
            <TouchableOpacity
              key={event.id}
              style={[
                styles.marker,
                { top: pos.top, left: pos.left },
                selectedEvent?.id === event.id && styles.markerSelected
              ]}
              onPress={() => handleMarkerPress(event, index)}
            >
              <View style={[
                styles.markerInner,
                selectedEvent?.id === event.id && styles.markerInnerSelected
              ]}>
                <Ionicons 
                  name="calendar" 
                  size={16} 
                  color={selectedEvent?.id === event.id ? Colors.white : Colors.primary} 
                />
              </View>
              <View style={[
                styles.markerPoint,
                selectedEvent?.id === event.id && styles.markerPointSelected
              ]} />
            </TouchableOpacity>
          );
        })}

        {/* Current Location Marker */}
        <View style={styles.currentLocation}>
          <View style={styles.currentLocationPulse} />
          <View style={styles.currentLocationDot} />
        </View>
      </View>

      {/* Event Cards */}
      <View style={styles.cardsContainer}>
        <ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + 20}
          decelerationRate="fast"
          contentContainerStyle={styles.cardsScroll}
        >
          {nearbyEvents.map((event, index) => (
            <TouchableOpacity
              key={event.id}
              style={styles.cardWrapper}
              onPress={() => handleEventPress(event)}
              activeOpacity={0.9}
            >
              <View style={styles.eventCard}>
                <Image source={{ uri: event.image }} style={styles.cardImage} />
                <View style={styles.cardContent}>
                  <View style={styles.cardHeader}>
                    <View style={[styles.categoryDot, { backgroundColor: getCategoryColor(event.category) }]} />
                    <Text style={styles.cardCategory}>{event.category}</Text>
                    <Text style={styles.cardDistance}>0.{(index + 1) * 3} mi</Text>
                  </View>
                  <Text style={styles.cardTitle} numberOfLines={1}>{event.title}</Text>
                  <View style={styles.cardMeta}>
                    <Ionicons name="location-outline" size={14} color={Colors.textSecondary} />
                    <Text style={styles.cardLocation} numberOfLines={1}>{event.location}</Text>
                  </View>
                  <View style={styles.cardFooter}>
                    <View style={styles.attendeesMini}>
                      {[1, 2, 3].map((_, i) => (
                        <Image 
                          key={i}
                          source={{ uri: `https://i.pravatar.cc/30?img=${i + 30}` }}
                          style={[styles.miniAvatar, { marginLeft: i * -8 }]}
                        />
                      ))}
                      <Text style={styles.attendeesCount}>+{event.attendees}</Text>
                    </View>
                    <View style={styles.cardPrice}>
                      <Text style={styles.priceText}>{event.price}</Text>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="navigate" size={22} color={Colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="layers-outline" size={22} color={Colors.text} />
        </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  screenTitle: {
    ...Typography.h4,
    color: Colors.text,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
    opacity: 0.4,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholderText: {
    fontSize: 64,
    marginBottom: Spacing.sm,
  },
  mapPlaceholderSubtext: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  marker: {
    position: 'absolute',
    alignItems: 'center',
  },
  markerInner: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  markerInnerSelected: {
    backgroundColor: Colors.primary,
  },
  markerSelected: {
    zIndex: 10,
  },
  markerPoint: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: Colors.white,
    marginTop: -2,
  },
  markerPointSelected: {
    borderTopColor: Colors.primary,
  },
  currentLocation: {
    position: 'absolute',
    top: '50%',
    left: '45%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentLocationPulse: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary + '20',
    position: 'absolute',
  },
  currentLocationDot: {
    width: 16,
    height: 16,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary,
    borderWidth: 3,
    borderColor: Colors.white,
  },
  cardsContainer: {
    position: 'absolute',
    bottom: Spacing.xl,
    left: 0,
    right: 0,
  },
  cardsScroll: {
    paddingHorizontal: Spacing.lg,
  },
  cardWrapper: {
    width: CARD_WIDTH,
    marginRight: 20,
  },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    ...Shadows.lg,
  },
  cardImage: {
    width: 100,
    height: 120,
  },
  cardContent: {
    flex: 1,
    padding: Spacing.sm,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: BorderRadius.full,
  },
  cardCategory: {
    ...Typography.caption,
    color: Colors.textSecondary,
    flex: 1,
  },
  cardDistance: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
  cardTitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardLocation: {
    ...Typography.caption,
    color: Colors.textSecondary,
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attendeesMini: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniAvatar: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  attendeesCount: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginLeft: Spacing.xs,
  },
  cardPrice: {
    backgroundColor: Colors.primaryMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xxs,
    borderRadius: BorderRadius.sm,
  },
  priceText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
  quickActions: {
    position: 'absolute',
    right: Spacing.md,
    bottom: 200,
    gap: Spacing.sm,
  },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
});

export default MapScreen;
