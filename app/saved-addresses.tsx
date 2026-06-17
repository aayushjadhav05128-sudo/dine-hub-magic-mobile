import React from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SavedAddressesScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];

  const addresses = [
    { id: '1', type: 'Home', address: '123, Seawoods Estate, Navi Mumbai', icon: 'home' },
    { id: '2', type: 'Work', address: 'Mindspace, Airoli, Navi Mumbai', icon: 'work' },
    { id: '3', type: 'Other', address: 'Inorbit Mall, Vashi, Navi Mumbai', icon: 'location-on' },
  ];

  return (
    <ThemedView style={[styles.container, { backgroundColor: activeColors.background }]}>
      <SafeAreaView edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color={activeColors.text} />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle} type="title">Saved Addresses</ThemedText>
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity style={[styles.addNewButton, { borderColor: activeColors.primary }]}>
          <MaterialIcons name="add" size={20} color={activeColors.primary} />
          <ThemedText style={[styles.addNewText, { color: activeColors.primary }]} type="defaultSemiBold">
            Add New Address
          </ThemedText>
        </TouchableOpacity>

        <ThemedText style={styles.sectionTitle} type="defaultSemiBold">SAVED ADDRESSES</ThemedText>

        {addresses.map((item) => (
          <View key={item.id} style={[styles.addressCard, { borderColor: activeColors.border }]}>
            <View style={styles.iconContainer}>
              <MaterialIcons name={item.icon as any} size={24} color={activeColors.text} />
            </View>
            <View style={styles.addressInfo}>
              <ThemedText style={styles.addressType} type="defaultSemiBold">{item.type}</ThemedText>
              <ThemedText style={styles.addressDetail}>{item.address}</ThemedText>
            </View>
            <TouchableOpacity style={styles.moreButton}>
              <MaterialIcons name="more-vert" size={24} color={activeColors.muted} />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 20,
  },
  content: {
    padding: 16,
  },
  addNewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderWidth: 1,
    borderRadius: 12,
    borderStyle: 'dashed',
    marginBottom: 24,
    backgroundColor: '#FFF8F2',
  },
  addNewText: {
    marginLeft: 8,
    fontSize: 15,
  },
  sectionTitle: {
    fontSize: 13,
    color: '#888',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderWidth: 1,
    borderRadius: 16,
    marginBottom: 12,
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 40,
    alignItems: 'center',
  },
  addressInfo: {
    flex: 1,
    paddingRight: 16,
  },
  addressType: {
    fontSize: 16,
    marginBottom: 4,
  },
  addressDetail: {
    fontSize: 13.5,
    color: '#666',
    lineHeight: 20,
  },
  moreButton: {
    padding: 4,
  },
});
