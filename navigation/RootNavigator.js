import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import AboutScreen from '../screens/AboutScreen';
import ProjectsScreen from '../screens/ProjectsScreen';
import ContactScreen from '../screens/ContactScreen';
import { useThemeColors } from '../theme';

const Tab = createBottomTabNavigator();

export default function RootNavigator() {
  const colors = useThemeColors();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.subtext,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName = 'home-outline';
          if (route.name === 'About') iconName = focused ? 'home' : 'home-outline';
          if (route.name === 'Projects') iconName = focused ? 'briefcase' : 'briefcase-outline';
          if (route.name === 'Contact') iconName = focused ? 'mail' : 'mail-outline';
          return <Ionicons name={iconName} size={size} color={color} accessibilityLabel={`${route.name} tab icon`} />;
        }
      })}
    >
      <Tab.Screen name="About" component={AboutScreen} options={{ title: 'Tentang' }} />
      <Tab.Screen name="Projects" component={ProjectsScreen} options={{ title: 'Proyek' }} />
      <Tab.Screen name="Contact" component={ContactScreen} options={{ title: 'Kontak' }} />
    </Tab.Navigator>
  );
}