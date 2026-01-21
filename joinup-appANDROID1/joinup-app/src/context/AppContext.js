import React, { createContext, useContext, useState, useCallback } from 'react';
import { events as mockEvents, communities as mockCommunities, currentUser as mockUser, notifications as mockNotifications } from '../data/mockData';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [events, setEvents] = useState(mockEvents);
  const [communities, setCommunities] = useState(mockCommunities);
  const [user, setUser] = useState(mockUser);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [savedEvents, setSavedEvents] = useState(mockUser.savedEvents);
  const [joinedEvents, setJoinedEvents] = useState(mockUser.upcomingEvents);
  const [joinedCommunities, setJoinedCommunities] = useState(mockUser.joinedCommunities);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Event actions
  const toggleSaveEvent = useCallback((eventId) => {
    setSavedEvents(prev => 
      prev.includes(eventId) 
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  }, []);

  const toggleJoinEvent = useCallback((eventId) => {
    setJoinedEvents(prev => 
      prev.includes(eventId) 
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
    // Update attendee count
    setEvents(prev => prev.map(event => {
      if (event.id === eventId) {
        const isJoining = !joinedEvents.includes(eventId);
        return {
          ...event,
          attendees: isJoining ? event.attendees + 1 : event.attendees - 1
        };
      }
      return event;
    }));
  }, [joinedEvents]);

  const isEventSaved = useCallback((eventId) => savedEvents.includes(eventId), [savedEvents]);
  const isEventJoined = useCallback((eventId) => joinedEvents.includes(eventId), [joinedEvents]);

  // Community actions
  const toggleJoinCommunity = useCallback((communityId) => {
    setJoinedCommunities(prev => 
      prev.includes(communityId) 
        ? prev.filter(id => id !== communityId)
        : [...prev, communityId]
    );
    // Update member count
    setCommunities(prev => prev.map(community => {
      if (community.id === communityId) {
        const isJoining = !joinedCommunities.includes(communityId);
        return {
          ...community,
          memberCount: isJoining ? community.memberCount + 1 : community.memberCount - 1
        };
      }
      return community;
    }));
  }, [joinedCommunities]);

  const isCommunityJoined = useCallback((communityId) => joinedCommunities.includes(communityId), [joinedCommunities]);

  // Search and filter
  const filteredEvents = events.filter(event => {
    const matchesSearch = searchQuery === '' || 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !selectedCategory || event.categoryId === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Get events by various criteria
  const getFeaturedEvents = useCallback(() => events.filter(e => e.isFeatured), [events]);
  const getUpcomingEvents = useCallback(() => events.slice(0, 5), [events]);
  const getNearbyEvents = useCallback(() => events.filter(e => !e.isOnline), [events]);
  const getEventById = useCallback((id) => events.find(e => e.id === id), [events]);
  const getCommunityById = useCallback((id) => communities.find(c => c.id === id), [communities]);

  // Notification actions
  const markNotificationRead = useCallback((notificationId) => {
    setNotifications(prev => prev.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));
  }, []);

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  const value = {
    // State
    events,
    communities,
    user,
    notifications,
    savedEvents,
    joinedEvents,
    joinedCommunities,
    searchQuery,
    selectedCategory,
    filteredEvents,
    unreadNotificationCount,
    
    // Setters
    setSearchQuery,
    setSelectedCategory,
    
    // Actions
    toggleSaveEvent,
    toggleJoinEvent,
    toggleJoinCommunity,
    isEventSaved,
    isEventJoined,
    isCommunityJoined,
    markNotificationRead,
    
    // Getters
    getFeaturedEvents,
    getUpcomingEvents,
    getNearbyEvents,
    getEventById,
    getCommunityById,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
