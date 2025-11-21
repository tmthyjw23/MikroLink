import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { UrlTile, PROVIDER_DEFAULT } from 'react-native-maps';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withTiming,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { Search } from 'lucide-react-native';

export default function HomeScreen() {
  const [searchBarVisible, setSearchBarVisible] = useState(true);
  const mapRef = useRef<MapView>(null);
  const panTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const searchBarOpacity = useSharedValue(1);

  const handleMapRegionChange = () => {
    if (!searchBarVisible) return;

    // Hide search bar when panning
    setSearchBarVisible(false);
    searchBarOpacity.value = withTiming(0, { duration: 200 });

    // Clear existing timeout
    if (panTimeoutRef.current) {
      clearTimeout(panTimeoutRef.current);
    }

    // Show search bar after user stops panning
    panTimeoutRef.current = setTimeout(() => {
      setSearchBarVisible(true);
      searchBarOpacity.value = withTiming(1, { duration: 200 });
    }, 1000);
  };

  const searchBarAnimatedStyle = useAnimatedStyle(() => ({
    opacity: searchBarOpacity.value,
  }));

  return (
    <View style={styles.container}>
      {Platform.OS !== 'web' ? (
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_DEFAULT}
          initialRegion={{
            latitude: 1.4748,
            longitude: 124.8428,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          onRegionChange={handleMapRegionChange}
          showsUserLocation
          showsMyLocationButton={false}
        >
          <UrlTile
            urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            maximumZ={19}
            tileSize={256}
          />
        </MapView>
      ) : (
        <View style={[styles.map, styles.webMapFallback]}>
          <Text style={styles.webMapText}>🗺️ Map View</Text>
          <Text style={styles.webMapSubtext}>Manado, Indonesia</Text>
          <Text style={styles.webMapNote}>Map view available on mobile devices</Text>
        </View>
      )}

      {/* Glassmorphism Search Bar */}
      {searchBarVisible && (
        <Animated.View
          entering={FadeIn}
          exiting={FadeOut}
          style={[styles.searchBarContainer, searchBarAnimatedStyle]}
        >
          <SafeAreaView edges={['top']}>
            <Pressable style={styles.searchBar}>
              <Search size={20} color="#64748B" style={styles.searchIcon} />
              <Text style={styles.searchPlaceholder}>
                Mau kemana hari ini, Timothy?
              </Text>
            </Pressable>
          </SafeAreaView>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  webMapFallback: {
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webMapText: {
    fontSize: 32,
    marginBottom: 8,
  },
  webMapSubtext: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  webMapNote: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  searchBarContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    marginHorizontal: 20,
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 9999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 16,
    color: '#64748B',
  },
});

