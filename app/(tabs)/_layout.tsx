import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import FloatingTabBar from '../../components/FloatingTabBar';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={Platform.OS !== 'web' ? (props: BottomTabBarProps) => <FloatingTabBar {...props} /> : undefined}
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: Platform.OS === 'web' ? undefined : {
          display: 'none', // Hide default tab bar since we're using custom one
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="routes"
        options={{
          title: 'Routes',
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
        }}
      />
    </Tabs>
  );
}

