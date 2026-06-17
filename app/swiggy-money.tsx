import React from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';

const { width } = Dimensions.get('window');

export default function SwiggyMoneyScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];

  return (
    <ThemedView style={[styles.container, { backgroundColor: activeColors.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle} type="title">Swiggy Money</ThemedText>
        </View>
        
        <View style={styles.balanceContainer}>
          <ThemedText style={styles.balanceLabel}>AVAILABLE BALANCE</ThemedText>
          <ThemedText style={styles.balanceAmount} type="title">₹ 1,250.00</ThemedText>
          <TouchableOpacity style={styles.addMoneyButton}>
            <ThemedText style={styles.addMoneyText} type="defaultSemiBold">+ Add Money</ThemedText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.infoCard, { borderColor: activeColors.border }]}>
          <MaterialIcons name="info-outline" size={24} color={activeColors.primary} style={styles.infoIcon} />
          <View style={styles.infoTextContainer}>
            <ThemedText style={styles.infoTitle} type="defaultSemiBold">Seamless Payments</ThemedText>
            <ThemedText style={styles.infoSubtitle}>Use Swiggy money for faster checkouts and instant refunds on your orders.</ThemedText>
          </View>
        </View>

        <ThemedText style={styles.sectionTitle} type="defaultSemiBold">RECENT TRANSACTIONS</ThemedText>

        {[1, 2, 3].map((item, index) => (
          <View key={index} style={[styles.transactionCard, { borderColor: activeColors.border }]}>
            <View style={[styles.txIconContainer, { backgroundColor: index === 1 ? '#E6F4FE' : '#FEECE6' }]}>
              <MaterialIcons 
                name={index === 1 ? 'add' : 'restaurant'} 
                size={22} 
                color={index === 1 ? '#0EA5E9' : '#FC8019'} 
              />
            </View>
            <View style={styles.txInfo}>
              <ThemedText style={styles.txTitle} type="defaultSemiBold">
                {index === 1 ? 'Added to Wallet' : 'Order at Burger King'}
              </ThemedText>
              <ThemedText style={styles.txDate}>Mar {20 - index}, 2024</ThemedText>
            </View>
            <ThemedText 
              style={[styles.txAmount, { color: index === 1 ? '#10B981' : activeColors.text }]} 
              type="defaultSemiBold"
            >
              {index === 1 ? '+₹500' : '-₹349'}
            </ThemedText>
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
  safeArea: {
    backgroundColor: '#FC8019',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 20,
    color: '#FFF',
  },
  balanceContainer: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
  },
  balanceLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 8,
    fontWeight: '600',
  },
  balanceAmount: {
    fontSize: 42,
    color: '#FFF',
    marginBottom: 20,
  },
  addMoneyButton: {
    backgroundColor: '#FFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  addMoneyText: {
    color: '#FC8019',
    fontSize: 15,
  },
  content: {
    padding: 16,
    paddingTop: 24,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF8F2',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 28,
  },
  infoIcon: {
    marginRight: 16,
    marginTop: 2,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    marginBottom: 4,
  },
  infoSubtitle: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 13,
    color: '#888',
    letterSpacing: 0.5,
    marginBottom: 16,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderRadius: 16,
    marginBottom: 12,
    backgroundColor: '#FFF',
  },
  txIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  txInfo: {
    flex: 1,
  },
  txTitle: {
    fontSize: 15,
    marginBottom: 4,
  },
  txDate: {
    fontSize: 12,
    color: '#888',
  },
  txAmount: {
    fontSize: 16,
  },
});
