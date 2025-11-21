import React from 'react';
import { View, Pressable, StyleSheet, Platform } from 'react-native';
import { useAnimatedStyle, useSharedValue, withSpring, interpolate } from 'react-native-reanimated';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, Map, MessageCircle, User } from 'lucide-react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const TabIcon = ({ route, isFocused, onPress }: { route: any; isFocused: boolean; onPress: () => void }) => {
  const scale = useSharedValue(1);
  const glowScale = useSharedValue(isFocused ? 1 : 0);

  React.useEffect(() => {
    glowScale.value = withSpring(isFocused ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });
  }, [isFocused]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(glowScale.value, [0, 1], [0.8, 1.2]) }],
    opacity: interpolate(glowScale.value, [0, 1], [0, 1]),
  }));

  const handlePress = () => {
    scale.value = withSpring(0.9, {
      damping: 10,
      stiffness: 300,
    }, () => {
      scale.value = withSpring(1, {
        damping: 10,
        stiffness: 300,
      });
    });
    onPress();
  };

  const getIcon = () => {
    switch (route.name) {
      case 'index':
      case 'home':
        return <Home size={24} color={isFocused ? '#FFFFFF' : '#B3E5FC'} />;
      case 'routes':
        return <Map size={24} color={isFocused ? '#FFFFFF' : '#B3E5FC'} />;
      case 'chat':
        return <MessageCircle size={24} color={isFocused ? '#FFFFFF' : '#B3E5FC'} />;
      case 'profile':
        return <User size={24} color={isFocused ? '#FFFFFF' : '#B3E5FC'} />;
      default:
        return <Home size={24} color={isFocused ? '#FFFFFF' : '#B3E5FC'} />;
    }
  };

  return (
    <Pressable onPress={handlePress} style={styles.tabButton}>
      <Animated.View style={[styles.iconContainer, glowAnimatedStyle]}>
        <Animated.View style={[styles.glowCircle, { opacity: isFocused ? 0.3 : 0 }]} />
      </Animated.View>
      <Animated.View style={animatedStyle}>
        {getIcon()}
      </Animated.View>
    </Pressable>
  );
};

export default function FloatingTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { bottom: Math.max(insets.bottom, 20) + 20 }]}>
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
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <TabIcon
              key={route.key}
              route={route}
              isFocused={isFocused}
              onPress={onPress}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 20,
    right: 20,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    pointerEvents: 'box-none',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#1E88E5',
    borderRadius: 9999,
    paddingVertical: 12,
    paddingHorizontal: 16,
    shadowColor: '#1E88E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    justifyContent: 'space-around',
    alignItems: 'center',
    minHeight: 64,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingVertical: 8,
  },
  iconContainer: {
    position: 'absolute',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
});

