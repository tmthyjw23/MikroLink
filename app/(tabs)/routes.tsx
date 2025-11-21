import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import AnimatedButton from '../../components/AnimatedButton';

interface RouteCard {
  id: string;
  name: string;
  color: string;
  price: string;
  description: string;
}

const routes: RouteCard[] = [
  {
    id: '1',
    name: 'Paal Dua - Bitung',
    color: '#EF4444',
    price: 'Rp 6.000',
    description: 'Via Jalan Raya Manado - Bitung',
  },
  {
    id: '2',
    name: 'Manado - Tomohon',
    color: '#3B82F6',
    price: 'Rp 6.000',
    description: 'Via Jalan Raya Manado - Tomohon',
  },
  {
    id: '3',
    name: 'Kota - Terminal',
    color: '#10B981',
    price: 'Rp 5.000',
    description: 'Rute dalam kota Manado',
  },
  {
    id: '4',
    name: 'Airport - Kota',
    color: '#F59E0B',
    price: 'Rp 8.000',
    description: 'Terminal Bandara ke Pusat Kota',
  },
  {
    id: '5',
    name: 'Mall - Terminal',
    color: '#8B5CF6',
    price: 'Rp 5.000',
    description: 'Rute belanja populer',
  },
];

const RouteCard = ({ route, index }: { route: RouteCard; index: number }) => {
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100)}
      style={styles.card}
    >
      <View style={styles.cardContent}>
        <View style={styles.leftSection}>
          <View style={[styles.routeDot, { backgroundColor: route.color }]} />
          <View style={styles.routeInfo}>
            <Text style={styles.routeName}>{route.name}</Text>
            <Text style={styles.routeDescription}>{route.description}</Text>
            <View style={styles.priceBadge}>
              <Text style={styles.priceText}>{route.price}</Text>
            </View>
          </View>
        </View>
        <View style={styles.rightSection}>
          <AnimatedButton
            title="Lihat Rute"
            onPress={() => console.log(`View route: ${route.id}`)}
            style={styles.viewButton}
            textStyle={styles.viewButtonText}
          />
        </View>
      </View>
    </Animated.View>
  );
};

export default function RoutesScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Rute Angkot</Text>
        <Text style={styles.subtitle}>Pilih rute yang ingin Anda lihat</Text>
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {routes.map((route, index) => (
          <RouteCard key={route.id} route={route} index={index} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  leftSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 12,
  },
  routeInfo: {
    flex: 1,
  },
  routeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  routeDescription: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 8,
  },
  priceBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  priceText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  rightSection: {
    marginLeft: 12,
  },
  viewButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    minWidth: 100,
  },
  viewButtonText: {
    fontSize: 14,
  },
});

