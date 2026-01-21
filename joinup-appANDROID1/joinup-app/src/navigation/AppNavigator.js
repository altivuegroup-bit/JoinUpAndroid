import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, BorderRadius, Shadows } from '../utils/theme';

import { 
  HomeScreen, 
  ExploreScreen, 
  EventDetailScreen,
  CommunitiesScreen,
  MapScreen,
  ProfileScreen 
} from '../screens';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Stack Navigators for each tab
const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="EventDetail" component={EventDetailScreen} />
    <Stack.Screen name="CommunityDetail" component={CommunitiesScreen} />
  </Stack.Navigator>
);

const ExploreStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Explore" component={ExploreScreen} />
    <Stack.Screen name="EventDetail" component={EventDetailScreen} />
  </Stack.Navigator>
);

const CommunitiesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Communities" component={CommunitiesScreen} />
    <Stack.Screen name="CommunityDetail" component={CommunitiesScreen} />
    <Stack.Screen name="EventDetail" component={EventDetailScreen} />
  </Stack.Navigator>
);

const MapStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Map" component={MapScreen} />
    <Stack.Screen name="EventDetail" component={EventDetailScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Profile" component={ProfileScreen} />
    <Stack.Screen name="EventDetail" component={EventDetailScreen} />
    <Stack.Screen name="CommunityDetail" component={CommunitiesScreen} />
  </Stack.Navigator>
);

// Custom Tab Bar
const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.tabBarContainer}>
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          let iconName;
          switch (route.name) {
            case 'HomeTab':
              iconName = isFocused ? 'home' : 'home-outline';
              break;
            case 'ExploreTab':
              iconName = isFocused ? 'compass' : 'compass-outline';
              break;
            case 'CommunitiesTab':
              iconName = isFocused ? 'people' : 'people-outline';
              break;
            case 'MapTab':
              iconName = isFocused ? 'map' : 'map-outline';
              break;
            case 'ProfileTab':
              iconName = isFocused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'ellipse';
          }

          const label = options.tabBarLabel || route.name.replace('Tab', '');

          return (
            <View key={route.key} style={styles.tabItem}>
              <View
                style={[
                  styles.tabButton,
                  isFocused && styles.tabButtonActive
                ]}
              >
                <Ionicons
                  name={iconName}
                  size={24}
                  color={isFocused ? Colors.primary : Colors.gray400}
                  onPress={onPress}
                />
              </View>
              {isFocused && <View style={styles.activeIndicator} />}
            </View>
          );
        })}
      </View>
    </View>
  );
};

// Main Tab Navigator
const TabNavigator = () => (
  <Tab.Navigator
    tabBar={(props) => <CustomTabBar {...props} />}
    screenOptions={{
      headerShown: false,
    }}
  >
    <Tab.Screen 
      name="HomeTab" 
      component={HomeStack}
      options={{ tabBarLabel: 'Home' }}
    />
    <Tab.Screen 
      name="ExploreTab" 
      component={ExploreStack}
      options={{ tabBarLabel: 'Explore' }}
    />
    <Tab.Screen 
      name="CommunitiesTab" 
      component={CommunitiesStack}
      options={{ tabBarLabel: 'Groups' }}
    />
    <Tab.Screen 
      name="MapTab" 
      component={MapStack}
      options={{ tabBarLabel: 'Map' }}
    />
    <Tab.Screen 
      name="ProfileTab" 
      component={ProfileStack}
      options={{ tabBarLabel: 'Profile' }}
    />
  </Tab.Navigator>
);

// Main App Navigator
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    backgroundColor: 'transparent',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xxl,
    paddingVertical: 12,
    paddingHorizontal: 8,
    ...Shadows.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
  },
  tabButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabButtonActive: {
    backgroundColor: Colors.primaryMuted,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -8,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.primary,
  },
});

export default AppNavigator;
