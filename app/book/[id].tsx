import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Dimensions, Platform, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { getRestaurant, addBooking, restaurantsList } from '@/constants/mockData';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

const { width } = Dimensions.get('window');

const GUESTS_LIST = [1, 2, 3, 4, 5, 6, 7, 8];

const getNextSevenDays = () => {
  const days = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push({
      id: i.toString(),
      dayName: i === 0 ? 'Today' : dayNames[d.getDay()],
      dateNumber: d.getDate().toString(),
      monthName: monthNames[d.getMonth()],
      formattedDate: `${d.getDate()} ${monthNames[d.getMonth()]} ${d.getFullYear()}`
    });
  }
  return days;
};

const TIMES_LUNCH = ['12:00 PM', '12:15 PM', '12:30 PM', '12:45 PM', '01:00 PM', '01:15 PM', '01:30 PM', '01:45 PM', '02:00 PM', '02:15 PM', '02:30 PM', '02:45 PM'];
const TIMES_DINNER = ['07:00 PM', '07:15 PM', '07:30 PM', '07:45 PM', '08:00 PM', '08:15 PM', '08:30 PM', '08:45 PM', '09:00 PM', '09:15 PM', '09:30 PM', '09:45 PM', '10:00 PM', '10:15 PM', '10:30 PM', '10:45 PM', '11:00 PM', '11:15 PM'];
const TIMES_BREAKFAST = ['08:00 AM', '08:15 AM', '08:30 AM', '08:45 AM', '09:00 AM', '09:15 AM', '09:30 AM', '09:45 AM', '10:00 AM', '10:15 AM', '10:30 AM', '10:45 AM', '11:00 AM', '11:15 AM', '11:30 AM', '11:45 AM'];

export default function BookScreen() {
  const { id } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const restaurant = getRestaurant(id as string) || restaurantsList[0];

  const daysList = getNextSevenDays();

  // State
  const [step, setStep] = useState<1 | 2>(1);
  const [guests, setGuests] = useState(2);
  const [selectedDateIdx, setSelectedDateIdx] = useState('0');
  const [mealTime, setMealTime] = useState<'Breakfast' | 'Lunch' | 'Dinner'>('Dinner');
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<'exclusive' | 'regular'>('exclusive');

  const activeTimeList = mealTime === 'Breakfast' ? TIMES_BREAKFAST : mealTime === 'Lunch' ? TIMES_LUNCH : TIMES_DINNER;

  const handleProceedToStep2 = () => {
    if (!selectedTime) {
      Alert.alert('Select Time', 'Please select a visiting time.');
      return;
    }
    setStep(2);
  };

  const handlePayment = () => {
    const chosenDate = daysList.find(d => d.id === selectedDateIdx);
    addBooking({
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      restaurantImage: restaurant.image,
      restaurantLocation: restaurant.location,
      date: chosenDate?.formattedDate || '',
      timeSlot: selectedTime || '',
      guests: guests,
      specialRequests: selectedOffer === 'exclusive' ? '10% Off Applied' : 'Standard Booking',
    }).then((newBooking) => {
      Alert.alert('Success!', 'Your table has been reserved successfully.', [
        {
          text: 'View Bookings',
          onPress: () => router.replace('/bookings')
        }
      ]);
    }).catch(err => {
      Alert.alert('Error', 'Failed to confirm booking.');
    });
  };

  // -----------------------------------------------------
  // STEP 1 UI
  // -----------------------------------------------------
  if (step === 1) {
    return (
      <ThemedView style={[styles.container, { backgroundColor: activeColors.background }]}>
        <SafeAreaView edges={['top']} style={styles.safeArea}>
          
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <IconSymbol size={22} name="arrow.left" color={activeColors.text} />
            </TouchableOpacity>
            <View>
              <ThemedText style={styles.headerTitle} type="defaultSemiBold">Book table</ThemedText>
              <ThemedText style={styles.headerSubtitle}>{restaurant.name}</ThemedText>
            </View>
          </View>

          <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
            {/* Top Banner */}
            <View style={styles.topBanner}>
              <View style={styles.dineCashIcon}>
                <ThemedText style={styles.dineCashIconText}>2X</ThemedText>
              </View>
              <ThemedText style={styles.topBannerText} type="defaultSemiBold">Get flat 20% DineCash on your bill payment</ThemedText>
            </View>

            {/* Guests */}
            <View style={styles.section}>
              <ThemedText style={styles.sectionTitle} type="defaultSemiBold">Number of guest(s)</ThemedText>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
                {GUESTS_LIST.map(g => (
                  <TouchableOpacity 
                    key={g} 
                    style={[
                      styles.guestPill, 
                      { borderColor: guests === g ? '#FF5722' : activeColors.border, backgroundColor: guests === g ? '#FFF0E6' : activeColors.background }
                    ]}
                    onPress={() => setGuests(g)}
                  >
                    <ThemedText style={[styles.guestPillText, { color: guests === g ? '#FF5722' : activeColors.text }]}>{g}</ThemedText>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Dates */}
            <View style={styles.section}>
              <ThemedText style={styles.sectionTitle} type="defaultSemiBold">When are you visiting?</ThemedText>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
                {daysList.map((day) => {
                  const isSel = selectedDateIdx === day.id;
                  return (
                    <TouchableOpacity
                      key={day.id}
                      style={[
                        styles.datePill,
                        { borderColor: isSel ? '#FF5722' : activeColors.border, backgroundColor: isSel ? '#FFF0E6' : activeColors.background }
                      ]}
                      onPress={() => { setSelectedDateIdx(day.id); setSelectedTime(null); }}
                    >
                      <ThemedText style={[styles.dateNumber, { color: isSel ? '#FF5722' : activeColors.text }]} type="defaultSemiBold">{day.dateNumber}</ThemedText>
                      <ThemedText style={[styles.dayName, { color: isSel ? '#FF5722' : activeColors.text }]}>{day.dayName}</ThemedText>
                      <View style={styles.offBadge}>
                        <ThemedText style={styles.offBadgeText}>10% off</ThemedText>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Time Selector */}
            <View style={styles.timeSection}>
              <View style={styles.mealToggleRow}>
                <TouchableOpacity 
                  style={[styles.mealToggle, mealTime === 'Breakfast' ? styles.mealToggleActive : { backgroundColor: activeColors.background }]}
                  onPress={() => { setMealTime('Breakfast'); setSelectedTime(null); }}
                >
                  <IconSymbol size={16} name="sun.min.fill" color={mealTime === 'Breakfast' ? '#fff' : activeColors.text} />
                  <ThemedText style={[styles.mealToggleText, { color: mealTime === 'Breakfast' ? '#fff' : activeColors.text }]}>Breakfast</ThemedText>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.mealToggle, mealTime === 'Lunch' ? styles.mealToggleActive : { backgroundColor: activeColors.background }]}
                  onPress={() => { setMealTime('Lunch'); setSelectedTime(null); }}
                >
                  <IconSymbol size={16} name="sun.max.fill" color={mealTime === 'Lunch' ? '#fff' : activeColors.text} />
                  <ThemedText style={[styles.mealToggleText, { color: mealTime === 'Lunch' ? '#fff' : activeColors.text }]}>Lunch</ThemedText>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.mealToggle, mealTime === 'Dinner' ? styles.mealToggleActive : { backgroundColor: activeColors.background }]}
                  onPress={() => { setMealTime('Dinner'); setSelectedTime(null); }}
                >
                  <IconSymbol size={16} name="moon.fill" color={mealTime === 'Dinner' ? '#fff' : activeColors.text} />
                  <ThemedText style={[styles.mealToggleText, { color: mealTime === 'Dinner' ? '#fff' : activeColors.text }]}>Dinner</ThemedText>
                </TouchableOpacity>
              </View>

              <View style={styles.timeGrid}>
                {activeTimeList.map((time) => {
                  const isSel = selectedTime === time;
                  return (
                    <TouchableOpacity
                      key={time}
                      style={[
                        styles.timeSlotPill,
                        { borderColor: isSel ? '#FF5722' : activeColors.border, backgroundColor: isSel ? '#FFF0E6' : activeColors.background }
                      ]}
                      onPress={() => setSelectedTime(time)}
                    >
                      <ThemedText style={[styles.timeSlotText, { color: isSel ? '#FF5722' : activeColors.text }]} type="defaultSemiBold">{time}</ThemedText>
                    </TouchableOpacity>
                  );
                })}
              </View>
              <TouchableOpacity style={styles.viewLessBtn}>
                <ThemedText style={styles.viewLessText}>View less</ThemedText>
                <IconSymbol size={14} name="chevron.up" color="#FF5722" />
              </TouchableOpacity>
            </View>

            {/* Booking Options */}
            {selectedTime && (
              <View style={styles.optionsSection}>
                <ThemedText style={styles.sectionTitle} type="defaultSemiBold">Booking option for {selectedTime}</ThemedText>
                
                <TouchableOpacity 
                  style={[styles.optionCard, { borderColor: selectedOffer === 'exclusive' ? '#FF5722' : activeColors.border }]}
                  onPress={() => setSelectedOffer('exclusive')}
                  activeOpacity={0.9}
                >
                  <View style={styles.optionHeader}>
                    <View style={styles.oneLogo}>
                      <ThemedText style={styles.oneLogoText} type="defaultSemiBold">one</ThemedText>
                    </View>
                    <ThemedText style={styles.exclusiveBadge}>EXCLUSIVE</ThemedText>
                  </View>
                  
                  <View style={styles.radioRow}>
                    <View style={styles.radioCircle}>
                      {selectedOffer === 'exclusive' && <View style={styles.radioInner} />}
                    </View>
                    <ThemedText style={styles.optionTitle} type="defaultSemiBold">Flat 10% Off on Total Bill</ThemedText>
                  </View>
                  
                  <ThemedText style={styles.optionSub}>Redeemable cover charge: ₹25/guest</ThemedText>
                  <ThemedText style={styles.optionSubGreen}>Redeem it by paying final bill via Swiggy</ThemedText>
                  
                  <View style={[styles.divider, { backgroundColor: activeColors.border }]} />
                  <ThemedText style={styles.optionFooter}>1 month One plan for ₹1 will be auto-added in the next step. <ThemedText style={{textDecorationLine: 'underline'}}>View benefits</ThemedText></ThemedText>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.optionCard, { borderColor: selectedOffer === 'regular' ? '#FF5722' : activeColors.border }]}
                  onPress={() => setSelectedOffer('regular')}
                  activeOpacity={0.9}
                >
                  <ThemedText style={styles.regularBadge}>REGULAR OFFER</ThemedText>
                  <View style={styles.radioRow}>
                    <View style={styles.radioCircle}>
                      {selectedOffer === 'regular' && <View style={styles.radioInner} />}
                    </View>
                    <ThemedText style={styles.optionTitle} type="defaultSemiBold">Standard table booking</ThemedText>
                  </View>
                  <ThemedText style={styles.optionSub}>Cover charge: FREE</ThemedText>
                </TouchableOpacity>

                <ThemedText style={styles.bottomHint}>Coupons & additional offers available during bill payment</ThemedText>

                <View style={styles.termsRow}>
                  <ThemedText style={styles.sectionTitle} type="defaultSemiBold">Offer terms and conditions</ThemedText>
                  <IconSymbol size={20} name="chevron.down" color={activeColors.text} />
                </View>
              </View>
            )}
          </ScrollView>

        </SafeAreaView>

        {/* Bottom Proceed Bar */}
        <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <TouchableOpacity 
            style={[styles.proceedBtn, !selectedTime && { opacity: 0.5 }]} 
            disabled={!selectedTime}
            onPress={handleProceedToStep2}
          >
            <ThemedText style={styles.proceedBtnText} type="defaultSemiBold">Proceed</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    );
  }

  // -----------------------------------------------------
  // STEP 2 UI (Summary & Payment)
  // -----------------------------------------------------
  const chosenDate = daysList.find(d => d.id === selectedDateIdx);

  return (
    <ThemedView style={[styles.container, { backgroundColor: '#F8F9FA' }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        
        {/* Header */}
        <View style={[styles.header, { backgroundColor: '#fff', borderBottomWidth: 0 }]}>
          <TouchableOpacity style={styles.backButton} onPress={() => setStep(1)}>
            <IconSymbol size={22} name="arrow.left" color="#000" />
          </TouchableOpacity>
          <View>
            <ThemedText style={styles.headerTitle} type="defaultSemiBold">{restaurant.name}</ThemedText>
            <ThemedText style={styles.headerSubtitle}>{restaurant.location}</ThemedText>
          </View>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 150 }}>
          
          {/* Cover Charge Alert */}
          <View style={styles.coverAlert}>
            <ThemedText style={styles.coverAlertText}>Your cover charge of ₹50 will be redeemed when you pay your bill via Swiggy ✨</ThemedText>
          </View>

          {/* Details Card */}
          <View style={styles.detailsCard}>
            <View style={styles.detailsTopRow}>
              <View>
                <ThemedText style={styles.detailLabel} type="defaultSemiBold">Today</ThemedText>
                <ThemedText style={styles.detailValue}>{chosenDate?.formattedDate}</ThemedText>
              </View>
              <View>
                <ThemedText style={styles.detailLabel} type="defaultSemiBold">{mealTime}</ThemedText>
                <ThemedText style={styles.detailValue}>{selectedTime}</ThemedText>
              </View>
              <View>
                <ThemedText style={styles.detailLabel} type="defaultSemiBold">for {guests}</ThemedText>
                <ThemedText style={styles.detailValue}>guests</ThemedText>
              </View>
            </View>

            <View style={styles.restaurantInfo}>
              <ThemedText style={styles.detailLabel} type="defaultSemiBold">{restaurant.name}</ThemedText>
              <ThemedText style={styles.detailValue}>{restaurant.location}</ThemedText>
            </View>

            <View style={styles.ticketCutoutLeft} />
            <View style={styles.ticketCutoutRight} />
            <View style={styles.ticketDivider} />

            <View style={styles.selectedOfferBox}>
              <View style={styles.prebookBadge}>
                <ThemedText style={styles.prebookBadgeText} type="defaultSemiBold">one Pre-book Offer</ThemedText>
              </View>
              <ThemedText style={styles.selectedOfferText} type="defaultSemiBold">
                {selectedOffer === 'exclusive' ? 'Flat 10% Off on Total Bill' : 'Standard table booking'}
              </ThemedText>
            </View>
          </View>

          {/* Upsell Card */}
          {selectedOffer === 'exclusive' && (
            <View style={styles.upsellCard}>
              <View style={styles.specialBadge}>
                <ThemedText style={styles.specialBadgeText}>Special plan added for you</ThemedText>
              </View>
              <View style={styles.upsellRow}>
                <View style={{flex: 1}}>
                  <View style={styles.oneLogoSmall}>
                    <ThemedText style={styles.oneLogoTextSmall} type="defaultSemiBold">one</ThemedText>
                  </View>
                  <ThemedText style={styles.upsellTitle} type="defaultSemiBold">1 Month Plan</ThemedText>
                  <ThemedText style={styles.upsellDesc}>Enjoy unlimited access to pre-book offers on 7500+ restaurants.</ThemedText>
                  <TouchableOpacity>
                    <ThemedText style={styles.viewBenefitsText} type="defaultSemiBold">View all benefits {'>'}</ThemedText>
                  </TouchableOpacity>
                </View>
                <ThemedText style={styles.upsellPrice} type="defaultSemiBold">₹ 1</ThemedText>
              </View>
            </View>
          )}

          <ThemedText style={styles.billDetailsHeader} type="defaultSemiBold">Bill Details</ThemedText>
        </ScrollView>
      </SafeAreaView>

      {/* Bottom Payment Bar */}
      <View style={[styles.bottomPaymentBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <ThemedText style={styles.paymentHint}>🤩 One has been auto added to your order</ThemedText>
        <TouchableOpacity style={styles.proceedPayBtn} onPress={handlePayment}>
          <ThemedText style={styles.proceedBtnText} type="defaultSemiBold">Proceed to pay ₹51</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 16, paddingTop: 8,
  },
  backButton: { padding: 8, marginRight: 8 },
  headerTitle: { fontSize: 20 },
  headerSubtitle: { fontSize: 13, color: '#666', marginTop: 2 },
  
  topBanner: {
    backgroundColor: '#FFF8E1', flexDirection: 'row', alignItems: 'center', 
    paddingVertical: 12, paddingHorizontal: 16,
  },
  dineCashIcon: {
    backgroundColor: '#D4AF37', borderRadius: 4, width: 22, height: 22, 
    justifyContent: 'center', alignItems: 'center', marginRight: 10,
  },
  dineCashIconText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  topBannerText: { color: '#B8860B', fontSize: 13.5 },

  section: { marginTop: 24, paddingLeft: 16 },
  sectionTitle: { fontSize: 16, marginBottom: 12, paddingRight: 16 },
  hScroll: { gap: 12, paddingRight: 32 },

  guestPill: {
    width: 65, height: 45, borderRadius: 12, borderWidth: 1, 
    justifyContent: 'center', alignItems: 'center',
  },
  guestPillText: { fontSize: 16 },

  datePill: {
    width: 75, height: 85, borderRadius: 16, borderWidth: 1, 
    justifyContent: 'center', alignItems: 'center', paddingTop: 8,
  },
  dateNumber: { fontSize: 20, marginBottom: 2 },
  dayName: { fontSize: 13, marginBottom: 8 },
  offBadge: {
    backgroundColor: '#10B981', paddingHorizontal: 8, paddingVertical: 2, 
    borderRadius: 8, position: 'absolute', bottom: -8,
  },
  offBadgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },

  timeSection: { backgroundColor: '#F3F4F6', margin: 16, borderRadius: 20, padding: 16, marginTop: 30 },
  mealToggleRow: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 24, padding: 4, marginBottom: 16 },
  mealToggle: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', 
    paddingVertical: 10, borderRadius: 20, gap: 6,
  },
  mealToggleActive: { backgroundColor: '#1F2937' },
  mealToggleText: { fontSize: 14, fontWeight: '600' },

  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between' },
  timeSlotPill: {
    width: (width - 80) / 4, paddingVertical: 12, borderRadius: 12, borderWidth: 1, 
    backgroundColor: '#fff', alignItems: 'center',
  },
  timeSlotText: { fontSize: 12.5 },
  viewLessBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 16, gap: 4 },
  viewLessText: { color: '#FF5722', fontSize: 13, fontWeight: '600' },

  optionsSection: { paddingHorizontal: 16, marginTop: 16 },
  optionCard: {
    backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16,
  },
  optionHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
  oneLogo: { backgroundColor: '#FF5722', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  oneLogoText: { color: '#fff', fontSize: 12 },
  exclusiveBadge: { color: '#FF5722', fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
  
  radioRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 },
  radioCircle: {
    width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#FF5722',
    justifyContent: 'center', alignItems: 'center',
  },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#FF5722' },
  optionTitle: { fontSize: 16 },
  optionSub: { fontSize: 13, color: '#4B5563', marginLeft: 32, marginBottom: 4 },
  optionSubGreen: { fontSize: 13, color: '#10B981', marginLeft: 32, marginBottom: 12 },
  divider: { height: 1, width: '100%', marginVertical: 12, opacity: 0.5 },
  optionFooter: { fontSize: 12, color: '#4B5563', lineHeight: 18 },

  regularBadge: { color: '#9CA3AF', fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 12 },
  bottomHint: { fontSize: 12, color: '#9CA3AF', textAlign: 'center', marginBottom: 24 },
  termsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },

  bottomBar: {
    backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#f0f0f0', padding: 16,
  },
  proceedBtn: {
    backgroundColor: '#10B981', paddingVertical: 16, borderRadius: 12, alignItems: 'center',
  },
  proceedBtnText: { color: '#fff', fontSize: 16 },

  // Step 2 Styles
  coverAlert: {
    backgroundColor: '#E8F5E9', margin: 16, padding: 16, borderRadius: 12, 
    borderWidth: 1, borderColor: '#A5D6A7',
  },
  coverAlertText: { color: '#2E7D32', fontSize: 14, lineHeight: 20 },
  
  detailsCard: {
    backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 16, padding: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
    marginBottom: 16,
  },
  detailsTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  detailLabel: { fontSize: 16, marginBottom: 4 },
  detailValue: { fontSize: 13, color: '#666' },
  restaurantInfo: { marginBottom: 20 },
  
  ticketCutoutLeft: {
    position: 'absolute', left: -8, bottom: 65, width: 16, height: 16, borderRadius: 8, backgroundColor: '#F8F9FA'
  },
  ticketCutoutRight: {
    position: 'absolute', right: -8, bottom: 65, width: 16, height: 16, borderRadius: 8, backgroundColor: '#F8F9FA'
  },
  ticketDivider: {
    height: 1, backgroundColor: '#E5E7EB', borderStyle: 'dashed', marginBottom: 16, marginHorizontal: -16
  },

  selectedOfferBox: {
    borderWidth: 1, borderColor: '#FF5722', borderRadius: 12, padding: 12, position: 'relative', marginTop: 10
  },
  prebookBadge: {
    position: 'absolute', top: -10, left: 12, backgroundColor: '#FF5722', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10
  },
  prebookBadgeText: { color: '#fff', fontSize: 10 },
  selectedOfferText: { fontSize: 14, marginTop: 4 },

  upsellCard: {
    backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 16, padding: 16, paddingTop: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
    marginBottom: 24, position: 'relative'
  },
  specialBadge: {
    position: 'absolute', top: 0, left: 0, backgroundColor: '#10B981', 
    paddingHorizontal: 12, paddingVertical: 4, borderTopLeftRadius: 16, borderBottomRightRadius: 16
  },
  specialBadgeText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  upsellRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  oneLogoSmall: { backgroundColor: '#FF5722', paddingHorizontal: 4, paddingVertical: 1, borderRadius: 4, alignSelf: 'flex-start', marginBottom: 6 },
  oneLogoTextSmall: { color: '#fff', fontSize: 10 },
  upsellTitle: { fontSize: 15, marginBottom: 4 },
  upsellDesc: { fontSize: 12, color: '#666', lineHeight: 18, marginBottom: 8, paddingRight: 20 },
  viewBenefitsText: { fontSize: 13, color: '#374151' },
  upsellPrice: { fontSize: 18 },

  billDetailsHeader: { fontSize: 16, marginLeft: 16, marginBottom: 16 },

  bottomPaymentBar: {
    backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#f0f0f0', padding: 16,
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 10,
  },
  paymentHint: { fontSize: 13, textAlign: 'center', marginBottom: 12, color: '#4B5563' },
  proceedPayBtn: {
    backgroundColor: '#10B981', paddingVertical: 16, borderRadius: 12, alignItems: 'center',
  },
});
