import React from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function PaymentModesScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];

  const paymentModes = [
    { id: '1', title: 'HDFC Bank Credit Card', subtitle: 'Ends with 4242', icon: 'credit-card', type: 'Card' },
    { id: '2', title: 'Amazon Pay', subtitle: 'Linked to +91 9136963301', icon: 'account-balance-wallet', type: 'Wallet' },
    { id: '3', title: 'Google Pay', subtitle: 'aayush@okicici', icon: 'payments', type: 'UPI' },
  ];

  return (
    <ThemedView style={[styles.container, { backgroundColor: activeColors.background }]}>
      <SafeAreaView edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color={activeColors.text} />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle} type="title">Payment Modes</ThemedText>
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText style={styles.sectionTitle} type="defaultSemiBold">SAVED CARDS & WALLETS</ThemedText>

        {paymentModes.map((item) => (
          <View key={item.id} style={[styles.paymentCard, { borderColor: activeColors.border }]}>
            <View style={styles.iconContainer}>
              <MaterialIcons name={item.icon as any} size={26} color={activeColors.text} />
            </View>
            <View style={styles.paymentInfo}>
              <ThemedText style={styles.paymentTitle} type="defaultSemiBold">{item.title}</ThemedText>
              <ThemedText style={styles.paymentSubtitle}>{item.subtitle}</ThemedText>
            </View>
            <View style={styles.typeBadge}>
              <ThemedText style={styles.typeText}>{item.type}</ThemedText>
            </View>
          </View>
        ))}

        <TouchableOpacity style={[styles.addNewButton, { borderColor: activeColors.border }]}>
          <MaterialIcons name="add-circle-outline" size={24} color={activeColors.primary} />
          <View style={styles.addInfo}>
            <ThemedText style={[styles.addTitle, { color: activeColors.primary }]} type="defaultSemiBold">
              Add New Card
            </ThemedText>
            <ThemedText style={styles.addSubtitle}>Save and pay via cards.</ThemedText>
          </View>
          <MaterialIcons name="chevron-right" size={24} color={activeColors.muted} />
        </TouchableOpacity>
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
  sectionTitle: {
    fontSize: 13,
    color: '#888',
    letterSpacing: 0.5,
    marginBottom: 16,
    marginTop: 8,
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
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
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentTitle: {
    fontSize: 15.5,
    marginBottom: 4,
  },
  paymentSubtitle: {
    fontSize: 12.5,
    color: '#666',
  },
  typeBadge: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  typeText: {
    fontSize: 11,
    color: '#555',
    fontWeight: '600',
  },
  addNewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderRadius: 16,
    marginTop: 12,
    backgroundColor: '#FFF',
  },
  addInfo: {
    flex: 1,
    marginLeft: 14,
  },
  addTitle: {
    fontSize: 15.5,
    marginBottom: 2,
  },
  addSubtitle: {
    fontSize: 12.5,
    color: '#888',
  },
});
