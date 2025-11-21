import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Settings, Bell, HelpCircle, LogOut } from 'lucide-react-native';
import AnimatedButton from '../../components/AnimatedButton';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <User size={48} color="#1E88E5" />
            </View>
          </View>
          <Text style={styles.name}>Timothy</Text>
          <Text style={styles.email}>timothy@example.com</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <MenuRow icon={<Settings size={24} color="#64748B" />} title="Pengaturan" />
          <MenuRow icon={<Bell size={24} color="#64748B" />} title="Notifikasi" />
          <MenuRow icon={<HelpCircle size={24} color="#64748B" />} title="Bantuan" />
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <AnimatedButton
            title="Keluar"
            onPress={() => console.log('Logout')}
            style={[styles.logoutButton, { backgroundColor: '#EF4444' }]}
            textStyle={styles.logoutText}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const MenuRow = ({ icon, title }: { icon: React.ReactNode; title: string }) => {
  return (
    <View style={styles.menuRow}>
      <View style={styles.menuIcon}>{icon}</View>
      <Text style={styles.menuText}>{title}</Text>
      <View style={styles.menuArrow}>
        <Text style={styles.arrowText}>›</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#1E88E5',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#64748B',
  },
  menuSection: {
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
    paddingVertical: 8,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  menuIcon: {
    marginRight: 16,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: '#1E293B',
  },
  menuArrow: {
    marginLeft: 8,
  },
  arrowText: {
    fontSize: 24,
    color: '#64748B',
  },
  logoutSection: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  logoutButton: {
    marginTop: 16,
  },
  logoutText: {
    color: '#FFFFFF',
  },
});

