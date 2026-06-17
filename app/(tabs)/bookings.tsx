import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, FlatList, Alert } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBookings, cancelBooking, Booking } from '@/constants/mockData';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function BookingsScreen() {
  const bookings = useBookings();
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];
  const router = useRouter();

  const handleCancelBooking = (bookingId: string) => {
    Alert.alert(
      'Cancel Reservation',
      'Are you sure you want to cancel this table reservation?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            cancelBooking(bookingId);
            Alert.alert('Cancelled', 'Your reservation has been successfully cancelled.');
          },
        },
      ]
    );
  };

  const renderBookingItem = ({ item }: { item: Booking }) => {
    const isCancelled = item.status === 'Cancelled';
    
    return (
      <View style={[styles.card, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}>
        <View style={styles.cardHeader}>
          <Image source={{ uri: item.restaurantImage }} style={styles.thumbnail} contentFit="cover" />
          <View style={styles.headerInfo}>
            <ThemedText style={styles.restaurantName} type="defaultSemiBold">
              {item.restaurantName}
            </ThemedText>
            <View style={styles.locationContainer}>
              <IconSymbol size={14} name="mappin.and.ellipse" color={activeColors.muted} />
              <ThemedText style={[styles.locationText, { color: activeColors.muted }]}>
                {item.restaurantLocation}
              </ThemedText>
            </View>
          </View>
          <View style={[
            styles.badge, 
            { 
              backgroundColor: isCancelled 
                ? '#FEE2E2' 
                : item.status === 'Confirmed' 
                  ? '#DCFCE7' 
                  : '#F3F4F6'
            }
          ]}>
            <ThemedText style={[
              styles.badgeText, 
              { 
                color: isCancelled 
                  ? '#EF4444' 
                  : item.status === 'Confirmed' 
                    ? '#22C55E' 
                    : '#6B7280'
              }
            ]}>
              {item.status}
            </ThemedText>
          </View>
        </View>

        <View style={[styles.divider, { borderBottomColor: activeColors.border }]} />

        <View style={styles.detailsGrid}>
          <View style={styles.detailItem}>
            <IconSymbol size={16} name="calendar" color={activeColors.primary} />
            <ThemedText style={styles.detailLabel}>Date</ThemedText>
            <ThemedText style={styles.detailValue} type="defaultSemiBold">{item.date}</ThemedText>
          </View>
          <View style={styles.detailItem}>
            <IconSymbol size={16} name="clock.fill" color={activeColors.primary} />
            <ThemedText style={styles.detailLabel}>Time</ThemedText>
            <ThemedText style={styles.detailValue} type="defaultSemiBold">{item.timeSlot}</ThemedText>
          </View>
          <View style={styles.detailItem}>
            <IconSymbol size={16} name="person.2.fill" color={activeColors.primary} />
            <ThemedText style={styles.detailLabel}>Guests</ThemedText>
            <ThemedText style={styles.detailValue} type="defaultSemiBold">{item.guests} People</ThemedText>
          </View>
        </View>

        {item.specialRequests ? (
          <View style={[styles.notesContainer, { backgroundColor: activeColors.background }]}>
            <ThemedText style={[styles.notesLabel, { color: activeColors.muted }]}>Notes:</ThemedText>
            <ThemedText style={styles.notesText}>{item.specialRequests}</ThemedText>
          </View>
        ) : null}

        <View style={[styles.cardFooter, { borderTopColor: activeColors.border }]}>
          <ThemedText style={[styles.bookingId, { color: activeColors.muted }]}>
            Ref: {item.id}
          </ThemedText>
          {item.status === 'Confirmed' && (
            <TouchableOpacity 
              style={styles.cancelButton} 
              onPress={() => handleCancelBooking(item.id)}
            >
              <ThemedText style={styles.cancelButtonText} type="defaultSemiBold">Cancel Table</ThemedText>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  const emptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={[styles.emptyIconContainer, { backgroundColor: activeColors.border }]}>
        <IconSymbol size={48} name="calendar" color={activeColors.muted} />
      </View>
      <ThemedText style={styles.emptyTitle} type="subtitle">
        No active reservations
      </ThemedText>
      <ThemedText style={[styles.emptySubtitle, { color: activeColors.muted }]}>
        Book a table at your favorite restaurant and experience seamless dining.
      </ThemedText>
      <TouchableOpacity 
        style={[styles.exploreBtn, { backgroundColor: activeColors.primary }]}
        onPress={() => router.push('/')}
      >
        <ThemedText style={styles.exploreBtnText} type="defaultSemiBold">
          Explore Restaurants
        </ThemedText>
      </TouchableOpacity>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={[styles.header, { borderBottomColor: activeColors.border }]}>
          <ThemedText style={styles.headerTitle} type="title">
            Reservations
          </ThemedText>
          <ThemedText style={[styles.headerSubtitle, { color: activeColors.muted }]}>
            Your upcoming tables & history
          </ThemedText>
        </View>
        
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          renderItem={renderBookingItem}
          ListEmptyComponent={emptyState}
          contentContainerStyle={bookings.length === 0 ? styles.emptyListContent : styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 12,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 28,
    lineHeight: 34,
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
  emptyListContent: {
    flex: 1,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  restaurantName: {
    fontSize: 18,
    lineHeight: 22,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  locationText: {
    fontSize: 13,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  divider: {
    borderBottomWidth: 1,
    marginVertical: 14,
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  detailItem: {
    alignItems: 'flex-start',
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: '#8E8782',
    marginTop: 4,
    textTransform: 'uppercase',
  },
  detailValue: {
    fontSize: 14,
    marginTop: 2,
  },
  notesContainer: {
    marginTop: 12,
    padding: 10,
    borderRadius: 8,
  },
  notesLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  notesText: {
    fontSize: 13,
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  bookingId: {
    fontSize: 12,
    fontFamily: 'monospace',
  },
  cancelButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  cancelButtonText: {
    color: '#EF4444',
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
  },
  exploreBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
    shadowColor: '#FC8019',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  exploreBtnText: {
    color: '#fff',
    fontSize: 16,
  },
});
