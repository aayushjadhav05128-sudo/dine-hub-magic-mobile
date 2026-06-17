import React, { useRef } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { getRestaurant, offers, restaurantsList } from '@/constants/mockData';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

const { width } = Dimensions.get('window');
const HEADER_HEIGHT = 280;

export default function RestaurantDetailsScreen() {
  const { id } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Use the first restaurant as fallback if not found
  const restaurant = getRestaurant(id as string) || restaurantsList[0];

  const handlePayBillPress = () => {
    router.push({
      pathname: '/pay',
      params: { restaurantId: restaurant.id }
    });
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: activeColors.background }]}>
      
      {/* Floating Header Actions (Sticky at Top) */}
      <SafeAreaView style={styles.headerOverlay} edges={['top']}>
        <TouchableOpacity style={styles.circleButton} onPress={() => router.back()}>
          <IconSymbol size={22} name="arrow.left" color="#000" />
        </TouchableOpacity>
        <View style={styles.overlayRight}>
          <TouchableOpacity style={styles.circleButton}>
            <IconSymbol size={20} name="heart" color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.circleButton}>
            <IconSymbol size={20} name="square.and.arrow.up" color="#000" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Main Continuous Scroll */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 150 + insets.bottom }]}
      >
        
        {/* Banner Image inside scroll */}
        <View style={styles.bannerContainer}>
          <Image source={{ uri: restaurant.image }} style={styles.bannerImage} contentFit="cover" />
          <LinearGradient 
            colors={['rgba(0,0,0,0.6)', 'transparent']} 
            style={styles.heroGradientTop} 
          />
          <View style={styles.galleryBadge}>
            <IconSymbol size={14} name="photo.fill" color="#000" />
            <ThemedText style={styles.galleryBadgeText} type="defaultSemiBold">2 / 5</ThemedText>
          </View>
        </View>

        {/* Info Card */}
        <View style={[styles.detailsBlock, { backgroundColor: activeColors.background }]}>
          
          <View style={styles.dineCashBanner}>
            <View style={styles.hexagonIcon}>
              <ThemedText style={styles.hexagonText}>2X</ThemedText>
            </View>
            <ThemedText style={styles.dineCashBannerText} type="defaultSemiBold">
              Earn & Redeem 2X DineCash
            </ThemedText>
          </View>

          <View style={styles.nameRow}>
            <ThemedText style={[styles.restaurantName, { color: activeColors.text }]} type="title">
              {restaurant.name}
            </ThemedText>
            <View style={styles.ratingBadgeContainer}>
              <View style={styles.ratingBadge}>
                <ThemedText style={styles.ratingText} type="defaultSemiBold">
                  {restaurant.rating}
                </ThemedText>
                <IconSymbol size={12} name="star.fill" color="#fff" />
              </View>
              <ThemedText style={styles.reviewsText}>
                {restaurant.reviews} ratings
              </ThemedText>
            </View>
          </View>

          <ThemedText style={[styles.locationText, { color: activeColors.text }]}>
            {restaurant.distanceKm} km · {restaurant.location}
          </ThemedText>
          
          <ThemedText style={[styles.cuisineText, { color: activeColors.muted }]}>
            {restaurant.cuisine} | ₹{restaurant.priceForTwo} for two
          </ThemedText>

          <View style={styles.actionPillsRow}>
            <TouchableOpacity style={styles.timePill}>
              <ThemedText style={styles.openText} type="defaultSemiBold">Open</ThemedText>
              <ThemedText style={styles.timeText}> till 11PM</ThemedText>
              <IconSymbol size={12} name="chevron.down" color={activeColors.muted} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconPill}>
              <IconSymbol size={16} name="arrow.triangle.turn.up.right.diamond.fill" color={activeColors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconPill}>
              <IconSymbol size={16} name="phone.fill" color={activeColors.text} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: activeColors.border }]} />

        {/* Offers for you */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle} type="subtitle">Offers for you</ThemedText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.offersScroll}>
            {offers.map((offer, idx) => (
              <View key={idx} style={[styles.offerCard, { borderColor: activeColors.border }]}>
                <View style={styles.offerBadge}>
                  <ThemedText style={styles.offerBadgeText} type="defaultSemiBold">Pre-booking offers</ThemedText>
                </View>
                <View style={styles.oneExclusiveRow}>
                  <ThemedText style={styles.oneText} type="defaultSemiBold">one</ThemedText>
                  <ThemedText style={styles.exclusiveText} type="defaultSemiBold">EXCLUSIVE</ThemedText>
                </View>
                <ThemedText style={styles.offerTitle} type="subtitle">
                  {offer.title} <IconSymbol size={18} name="chevron.right" color="#000" />
                </ThemedText>
                <ThemedText style={styles.offerSubtitle}>
                  with 1 Month at just ₹1
                </ThemedText>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.divider, { backgroundColor: activeColors.border }]} />

        {/* AI Insights */}
        {restaurant.aiInsights && (
          <View style={styles.section}>
            <View style={styles.aiHeaderRow}>
              <ThemedText style={styles.sectionTitle} type="subtitle">Restaurant insights by</ThemedText>
              <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/6106/6106288.png' }} style={styles.aiSparkleIcon} />
            </View>
            <ThemedText style={[styles.aiSubtitle, { color: activeColors.muted }]}>
              Vibe. Food. Buzz. Powered by AI
            </ThemedText>
            <View style={styles.aiPillsContainer}>
              {restaurant.aiInsights.map((insight, idx) => (
                <TouchableOpacity key={idx} style={[styles.aiPill, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}>
                  <ThemedText style={styles.aiPillText}>"{insight}"</ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={[styles.divider, { backgroundColor: activeColors.border }]} />

        {/* Menu */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle} type="subtitle">Menu</ThemedText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.menuScroll}>
            {(restaurant.menuImages || [restaurant.image, restaurant.gallery[0]]).map((img, idx) => (
              <Image key={idx} source={{ uri: img }} style={styles.menuImageCard} contentFit="cover" />
            ))}
          </ScrollView>
          <ThemedText style={[styles.menuPagesText, { color: activeColors.muted }]}>
            All • 10 pages
          </ThemedText>
        </View>

        <View style={[styles.divider, { backgroundColor: activeColors.border }]} />

        {/* Photos Grid */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle} type="subtitle">Photos</ThemedText>
          <View style={styles.photosGrid}>
            <Image source={{ uri: restaurant.gallery[0] || restaurant.image }} style={styles.photoLarge} contentFit="cover" />
            <View style={styles.photosRightCol}>
              <Image source={{ uri: restaurant.gallery[1] || restaurant.image }} style={styles.photoSmallTop} contentFit="cover" />
              <Image source={{ uri: restaurant.image }} style={styles.photoSmallBottom} contentFit="cover" />
            </View>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: activeColors.border }]} />

        {/* Amenities */}
        {restaurant.amenities && (
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle} type="subtitle">Amenities ({restaurant.amenities.length})</ThemedText>
            <View style={styles.amenitiesGrid}>
              {restaurant.amenities.map((item, idx) => (
                <View key={idx} style={styles.amenityItem}>
                  <IconSymbol size={16} name="star" color={activeColors.text} />
                  <ThemedText style={[styles.amenityText, { color: activeColors.text }]}>{item}</ThemedText>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={[styles.divider, { backgroundColor: activeColors.border }]} />

        {/* Location Map */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle} type="subtitle">Location</ThemedText>
          <View style={styles.mapContainer}>
            <Image 
              source={{ uri: 'https://developers.google.com/static/maps/images/landing/hero_maps_static_api.png' }} 
              style={styles.mapImage} 
              contentFit="cover" 
            />
          </View>
          <View style={styles.locationInfoRow}>
            <ThemedText style={[styles.fullAddressText, { color: activeColors.text }]}>
              {restaurant.distanceKm} km • {restaurant.location}, Maharashtra 400614, India
            </ThemedText>
            <TouchableOpacity style={styles.iconPill}>
              <IconSymbol size={16} name="arrow.triangle.turn.up.right.diamond.fill" color={activeColors.text} />
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View style={[styles.bottomBarWrapper, { backgroundColor: activeColors.background, paddingBottom: Math.max(insets.bottom, 16) }]}>
        
        {/* Top DineCash Banner */}
        <LinearGradient 
          colors={['#E8F5E9', '#F1F8E9']} 
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          style={styles.bottomBanner}
        >
          <View style={styles.hexagonIconSmall}>
            <ThemedText style={styles.hexagonTextSmall}>2X</ThemedText>
          </View>
          <ThemedText style={styles.bottomBannerText} type="defaultSemiBold">
            Earn 20% DineCash on bill payment
          </ThemedText>
          <IconSymbol size={14} name="info.circle" color="#4CAF50" />
        </LinearGradient>

        <View style={styles.bottomButtonsRow}>
          <View style={styles.btnWrapper}>
            <TouchableOpacity 
              style={styles.bookTableBtn}
              onPress={() => router.push(`/book/${restaurant.id}`)}
              activeOpacity={0.9}
            >
              <ThemedText style={styles.bookTableText} type="defaultSemiBold">Book a table</ThemedText>
            </TouchableOpacity>
          </View>

          <View style={styles.btnWrapper}>
            <TouchableOpacity 
              style={styles.payBillBtn}
              onPress={handlePayBillPress}
              activeOpacity={0.9}
            >
              <ThemedText style={styles.payBillText} type="defaultSemiBold">Pay bill now</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </View>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bannerContainer: {
    height: HEADER_HEIGHT, width: '100%',
  },
  bannerImage: { height: '100%', width: '100%' },
  heroGradientTop: {
    position: 'absolute', top: 0, left: 0, right: 0, height: 100,
  },
  galleryBadge: {
    position: 'absolute', bottom: 16, right: 16,
    backgroundColor: '#fff', paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 6,
  },
  galleryBadgeText: { fontSize: 13, color: '#000' },
  headerOverlay: {
    position: 'absolute', left: 16, right: 16, top: 0,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', zIndex: 10,
  },
  circleButton: {
    width: 40, height: 40, borderRadius: 20,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: '#fff',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2,
  },
  overlayRight: { flexDirection: 'row', gap: 12 },
  scrollContent: { },
  detailsBlock: {
    padding: 16, borderTopLeftRadius: 24, borderTopRightRadius: 24, zIndex: 5, marginTop: -20,
  },
  dineCashBanner: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F5E9',
    padding: 8, borderRadius: 12, marginBottom: 16, alignSelf: 'flex-start', paddingRight: 16,
  },
  hexagonIcon: {
    backgroundColor: '#D4AF37', width: 28, height: 28, borderRadius: 8,
    justifyContent: 'center', alignItems: 'center', marginRight: 8,
  },
  hexagonText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  dineCashBannerText: { color: '#2E7D32', fontSize: 13 },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  restaurantName: { fontSize: 26, fontWeight: 'bold', flex: 1, lineHeight: 30 },
  ratingBadgeContainer: { alignItems: 'center' },
  ratingBadge: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#10B981',
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, gap: 4,
  },
  ratingText: { color: '#fff', fontSize: 14 },
  reviewsText: { fontSize: 10, color: '#666', marginTop: 4 },
  locationText: { fontSize: 15, marginBottom: 4 },
  cuisineText: { fontSize: 14, marginBottom: 16 },
  actionPillsRow: { flexDirection: 'row', gap: 12 },
  timePill: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6',
    paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12,
  },
  openText: { color: '#10B981', fontSize: 14 },
  timeText: { color: '#4B5563', fontSize: 14 },
  iconPill: {
    backgroundColor: '#F3F4F6', width: 38, height: 38, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
  },
  divider: { height: 8, width: '100%', opacity: 0.5 },
  section: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  offersScroll: { gap: 16, paddingRight: 16 },
  offerCard: {
    width: 280, padding: 16, borderRadius: 16, borderWidth: 1,
    backgroundColor: '#fff', shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  offerBadge: {
    alignSelf: 'center', backgroundColor: '#F3F4F6', paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, marginBottom: 12,
  },
  offerBadgeText: { fontSize: 12 },
  oneExclusiveRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, marginBottom: 8 },
  oneText: { color: '#FF5722', fontSize: 14 },
  exclusiveText: { color: '#FF5722', fontSize: 12, letterSpacing: 1 },
  offerTitle: { textAlign: 'center', fontSize: 20, marginBottom: 4 },
  offerSubtitle: { textAlign: 'center', color: '#FF5722', fontSize: 12, fontWeight: '600' },
  aiHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  aiSparkleIcon: { width: 24, height: 24 },
  aiSubtitle: { fontSize: 13, marginBottom: 16 },
  aiPillsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  aiPill: {
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, borderWidth: 1,
  },
  aiPillText: { fontSize: 14, color: '#374151' },
  menuScroll: { gap: 16 },
  menuImageCard: { width: 140, height: 180, borderRadius: 12 },
  menuPagesText: { marginTop: 12, fontSize: 13, fontWeight: '600' },
  photosGrid: { flexDirection: 'row', gap: 8, height: 200 },
  photoLarge: { flex: 2, borderRadius: 16, height: '100%' },
  photosRightCol: { flex: 1, gap: 8 },
  photoSmallTop: { flex: 1, borderRadius: 16 },
  photoSmallBottom: { flex: 1, borderRadius: 16 },
  amenitiesGrid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 16, columnGap: 16 },
  amenityItem: { width: '45%', flexDirection: 'row', alignItems: 'center', gap: 8 },
  amenityText: { fontSize: 14 },
  mapContainer: { width: '100%', height: 150, borderRadius: 16, overflow: 'hidden', marginBottom: 16 },
  mapImage: { width: '100%', height: '100%' },
  locationInfoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  fullAddressText: { flex: 1, fontSize: 14, lineHeight: 20, marginRight: 16 },
  bottomBarWrapper: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#f0f0f0',
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 10,
  },
  bottomBanner: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 16,
    justifyContent: 'center', gap: 8,
  },
  hexagonIconSmall: {
    backgroundColor: '#D4AF37', width: 20, height: 20, borderRadius: 4,
    justifyContent: 'center', alignItems: 'center',
  },
  hexagonTextSmall: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
  bottomBannerText: { color: '#2E7D32', fontSize: 13 },
  bottomButtonsRow: {
    flexDirection: 'row', paddingHorizontal: 16, paddingTop: 12, gap: 12,
  },
  btnWrapper: { flex: 1 },
  bookTableBtn: {
    backgroundColor: '#FFF0E6', paddingVertical: 14, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
  },
  bookTableText: { color: '#FF5722', fontSize: 16 },
  payBillBtn: {
    backgroundColor: '#FF5722', paddingVertical: 14, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
  },
  payBillText: { color: '#FFFFFF', fontSize: 16 },
});
