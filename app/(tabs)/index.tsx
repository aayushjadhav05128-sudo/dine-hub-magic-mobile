import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, TextInput, Dimensions, FlatList, Animated } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories, useRestaurants, offers, Restaurant } from '@/constants/mockData';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

const { width } = Dimensions.get('window');

const restaurantsNearMeImg = require('../../assets/images/restaurants_near_me_banner.png');
const preBookOffersImg = require('../../assets/images/pre_book_offers_banner.png');

const swiggyCategories = [
  { id: '1', label: 'Events and Experiences', category: 'bar', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=300' },
  { id: '2', label: 'Rooftop Places', category: 'bar', image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=300' },
  { id: '3', label: 'Family Friendly', category: 'family', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=300' },
  { id: '4', label: 'Pure Veg', category: 'fine-dining', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=300' },
  { id: '5', label: 'Cafes', category: 'cafe', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=300' },
  { id: '6', label: 'Nightlife & Drinks', category: 'bar', image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=300' },
  { id: '7', label: 'Buffets', category: 'buffet', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=300' },
  { id: '8', label: 'Five-Star Dining', category: 'fine-dining', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=300' },
  { id: '9', label: 'Quick bites', category: 'fast-food', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=300' },
  { id: '10', label: 'Asian Flavours', category: 'fine-dining', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=300' },
  { id: '11', label: 'North Indian', category: 'family', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=300' },
  { id: '12', label: 'South Indian', category: 'family', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=300' },
];

function StaggeredEntrance({ children, index }: { children: React.ReactNode; index: number }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 350,
        delay: index * 50,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 350,
        delay: index * 50,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index]);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      {children}
    </Animated.View>
  );
}

export default function HomeScreen() {
  const restaurants = useRestaurants();
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const [timeLeft, setTimeLeft] = useState({ minutes: 24, seconds: 59 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { minutes: 24, seconds: 59 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCategoryPress = (categoryId: string) => {
    router.push({
      pathname: '/map',
      params: { category: categoryId }
    });
  };

  const handleRestaurantPress = (id: string) => {
    router.push(`/restaurant/${id}`);
  };

  const formatTime = (val: number) => (val < 10 ? `0${val}` : val);

  return (
    <ThemedView style={[styles.container, { backgroundColor: activeColors.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        
        {/* Header Block */}
        <View style={styles.header}>
          <View>
            <ThemedText style={[styles.appName, { color: activeColors.primary }]} type="defaultSemiBold">
              SWIGGY DINEOUT
            </ThemedText>
            <TouchableOpacity style={styles.locationContainer}>
              <IconSymbol size={16} name="mappin.and.ellipse" color={activeColors.primary} />
              <ThemedText style={[styles.locationText, { color: activeColors.text }]} type="defaultSemiBold">
                Bandra West, Mumbai
              </ThemedText>
              <IconSymbol size={14} name="chevron.right" color={activeColors.muted} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity 
            style={[styles.passportBadge, { backgroundColor: 'rgba(252, 128, 25, 0.08)', borderColor: activeColors.primary }]}
            onPress={() => router.push('/profile')}
          >
            <ThemedText style={[styles.passportBadgeText, { color: activeColors.primary }]} type="defaultSemiBold">PROFILE</ThemedText>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          {/* Smart AI Search Bar */}
          <TouchableOpacity 
            style={[styles.searchBar, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}
            activeOpacity={0.9}
            onPress={() => router.push('/map')}
          >
            <IconSymbol size={20} name="magnifyingglass" color={activeColors.icon} />
            <ThemedText style={[styles.searchPlaceholder, { color: activeColors.muted }]}>
              What are you in the mood for? (e.g., rooftops)
            </ThemedText>
          </TouchableOpacity>

          {/* Hey, what's on your mind? Section */}
          <View style={styles.vibeSectionContainer}>
            <ThemedText style={[styles.mainSectionTitle, { color: activeColors.text }]} type="subtitle">
              Hey, what's on your mind?
            </ThemedText>

            {/* Side-by-side action banners */}
            <View style={styles.bannersRow}>
              <TouchableOpacity 
                style={[styles.bannerBtn, { backgroundColor: '#FAF1EB', borderColor: '#EADCD0' }]} 
                onPress={() => router.push('/map')}
                activeOpacity={0.9}
              >
                <View style={styles.bannerTextCol}>
                  <ThemedText style={styles.bannerBtnTitle} type="defaultSemiBold">Restaurants</ThemedText>
                  <ThemedText style={styles.bannerBtnTitle} type="defaultSemiBold">near me</ThemedText>
                </View>
                <Image source={restaurantsNearMeImg} style={styles.bannerBtnImage} contentFit="contain" />
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.bannerBtn, { backgroundColor: '#FCEDE7', borderColor: '#ECDDD6' }]} 
                onPress={() => router.push('/profile')}
                activeOpacity={0.9}
              >
                <View style={styles.bannerTextCol}>
                  <View style={styles.oneBadge}>
                    <ThemedText style={styles.oneBadgeText}>one</ThemedText>
                  </View>
                  <ThemedText style={styles.bannerBtnTitle} type="defaultSemiBold">Pre-Book</ThemedText>
                  <ThemedText style={styles.bannerBtnTitle} type="defaultSemiBold">Offers</ThemedText>
                </View>
                <Image source={preBookOffersImg} style={styles.bannerBtnImage} contentFit="contain" />
              </TouchableOpacity>
            </View>

            {/* 2-Row Horizontal Scroll Grid */}
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesScroll}
            >
              {(() => {
                const categoryPairs = [];
                for (let i = 0; i < swiggyCategories.length; i += 2) {
                  categoryPairs.push([swiggyCategories[i], swiggyCategories[i + 1]]);
                }
                return categoryPairs.map((pair, idx) => (
                  <View key={idx} style={styles.categoryColumn}>
                    {pair[0] && (
                      <TouchableOpacity 
                        style={[styles.categoryCard, { borderColor: activeColors.border }]}
                        onPress={() => handleCategoryPress(pair[0].category)}
                        activeOpacity={0.9}
                      >
                        <ThemedText style={styles.categoryCardTitle} type="defaultSemiBold">
                          {pair[0].label}
                        </ThemedText>
                        <Image source={{ uri: pair[0].image }} style={styles.categoryCardImage} contentFit="cover" />
                      </TouchableOpacity>
                    )}
                    {pair[1] && (
                      <TouchableOpacity 
                        style={[styles.categoryCard, { borderColor: activeColors.border }]}
                        onPress={() => handleCategoryPress(pair[1].category)}
                        activeOpacity={0.9}
                      >
                        <ThemedText style={styles.categoryCardTitle} type="defaultSemiBold">
                          {pair[1].label}
                        </ThemedText>
                        <Image source={{ uri: pair[1].image }} style={styles.categoryCardImage} contentFit="cover" />
                      </TouchableOpacity>
                    )}
                  </View>
                ));
              })()}
            </ScrollView>
          </View>

          {/* Flash Bookings Section (FOMO) */}
          <View style={[styles.flashContainer, { backgroundColor: activeColors.card, borderColor: activeColors.primary }]}>
            <View style={styles.flashHeader}>
              <View style={styles.flashTitleRow}>
                <ThemedText style={[styles.flashBadge, { backgroundColor: 'rgba(252, 128, 25, 0.1)', color: activeColors.primary }]}>⚡ FLASH RESERVE</ThemedText>
                <ThemedText style={[styles.flashHeading, { color: activeColors.text }]} type="defaultSemiBold">Get 50% Off Slots</ThemedText>
              </View>
              <View style={[styles.timerContainer, { backgroundColor: activeColors.border }]}>
                <ThemedText style={[styles.timerText, { color: activeColors.primary }]}>
                  {formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
                </ThemedText>
              </View>
            </View>
            <ThemedText style={[styles.flashDesc, { color: activeColors.muted }]}>Limited slots available. Instant dining discounts automatically applied at payment.</ThemedText>
          </View>

          {/* Dineout Profile Steal Deals */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <ThemedText style={[styles.sectionTitle, { color: activeColors.text }]} type="subtitle">
                Profile Steal Deals
              </ThemedText>
              <TouchableOpacity onPress={() => router.push('/profile')}>
                <ThemedText style={[styles.seeAllText, { color: activeColors.primary }]}>
                  View All
                </ThemedText>
              </TouchableOpacity>
            </View>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.offersScroll}
            >
              {offers.map((offer, idx) => (
                <StaggeredEntrance key={offer.id} index={idx}>
                  <View 
                    style={[styles.offerCard, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}
                  >
                    <View style={styles.offerBadge}>
                      <ThemedText style={styles.offerBadgeText} type="defaultSemiBold">MAX SAVINGS</ThemedText>
                    </View>
                    <View style={styles.offerTextContainer}>
                      <ThemedText style={[styles.offerTitle, { color: activeColors.text }]} type="subtitle">
                        {offer.title}
                      </ThemedText>
                      <ThemedText style={[styles.offerSubtitle, { color: activeColors.muted }]}>
                        {offer.subtitle}
                      </ThemedText>
                    </View>
                    <View style={[styles.offerCodeBadge, { borderColor: activeColors.primary, backgroundColor: 'rgba(252, 128, 25, 0.04)' }]}>
                      <ThemedText style={[styles.offerCodeText, { color: activeColors.primary }]} type="defaultSemiBold">
                        {offer.code}
                      </ThemedText>
                    </View>
                  </View>
                </StaggeredEntrance>
              ))}
            </ScrollView>
          </View>

          {/* Premium Places Nearby */}
          <View style={styles.sectionContainer}>
            <ThemedText style={[styles.sectionTitle, { color: activeColors.text }]} type="subtitle">
              Trending Restaurants
            </ThemedText>
            
            {isLoading ? (
              <View style={styles.restaurantGrid}>
                {[1, 2].map((i) => (
                  <View key={i} style={[styles.skeletonCard, { backgroundColor: activeColors.border }]} />
                ))}
              </View>
            ) : (
              <View style={styles.restaurantGrid}>
                {restaurants.map((restaurant, idx) => (
                  <StaggeredEntrance key={restaurant.id} index={idx}>
                    <TouchableOpacity 
                      style={[styles.restaurantCard, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}
                      activeOpacity={0.95}
                      onPress={() => handleRestaurantPress(restaurant.id)}
                    >
                      <View style={styles.imageContainer}>
                        <Image 
                          source={{ uri: restaurant.image }} 
                          style={styles.restaurantImage} 
                          contentFit="cover"
                        />
                        {restaurant.offer && (
                          <View style={[styles.offerOverlay, { backgroundColor: activeColors.primary }]}>
                            <ThemedText style={styles.offerOverlayText} type="defaultSemiBold">
                              🎉 {restaurant.offer}
                            </ThemedText>
                          </View>
                        )}
                        <View style={styles.ratingOverlay}>
                          <IconSymbol size={12} name="star.fill" color="#fff" />
                          <ThemedText style={styles.ratingOverlayText} type="defaultSemiBold">
                            {restaurant.rating}
                          </ThemedText>
                        </View>
                      </View>
                      <View style={styles.restaurantInfo}>
                        <View style={styles.infoRow}>
                          <ThemedText style={[styles.restaurantName, { color: activeColors.text }]} type="defaultSemiBold">
                            {restaurant.name}
                          </ThemedText>
                          <ThemedText style={[styles.distanceText, { color: activeColors.primary }]}>
                            {restaurant.distanceKm} km
                          </ThemedText>
                        </View>
                        <ThemedText style={[styles.cuisineText, { color: activeColors.muted }]}>
                          {restaurant.cuisine}
                        </ThemedText>
                        <View style={[styles.cardDivider, { borderBottomColor: activeColors.border }]} />
                        <View style={styles.footerRow}>
                          <View style={styles.statusRow}>
                            <View style={[styles.pulseDot, { backgroundColor: '#10B981' }]} />
                            <ThemedText style={[styles.locationLabel, { color: '#10B981' }]} type="defaultSemiBold">
                              Instant Slots Open
                            </ThemedText>
                          </View>
                          <ThemedText style={[styles.priceText, { color: activeColors.text }]} type="defaultSemiBold">
                            ₹{restaurant.priceForTwo} for 2
                          </ThemedText>
                        </View>
                      </View>
                    </TouchableOpacity>
                  </StaggeredEntrance>
                ))}
              </View>
            )}
          </View>
          
        </ScrollView>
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
    paddingTop: 12,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: {
    fontSize: 11,
    letterSpacing: 2,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  locationText: {
    fontSize: 16,
  },
  passportBadge: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  passportBadgeText: {
    fontSize: 12,
    letterSpacing: 0.5,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  searchPlaceholder: {
    fontSize: 14.5,
  },
  sectionContainer: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    paddingHorizontal: 20,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    letterSpacing: 0.2,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
  },
  vibeSectionContainer: {
    marginTop: 20,
  },
  mainSectionTitle: {
    paddingHorizontal: 20,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.2,
  },
  bannersRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    gap: 12,
    marginTop: 12,
  },
  bannerBtn: {
    flex: 1,
    height: 86,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 14,
    paddingRight: 4,
    borderWidth: 1,
    overflow: 'hidden',
  },
  bannerTextCol: {
    flex: 1,
    justifyContent: 'center',
  },
  bannerBtnTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    lineHeight: 18,
  },
  bannerBtnImage: {
    width: 60,
    height: 60,
  },
  oneBadge: {
    backgroundColor: '#FF5E5B',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  oneBadgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  categoriesScroll: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
    gap: 12,
  },
  categoryColumn: {
    gap: 12,
  },
  categoryCard: {
    width: 105,
    height: 140,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E9E9EB',
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  categoryCardTitle: {
    fontSize: 11.5,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1F2937',
    lineHeight: 14.5,
    marginTop: 10,
    paddingHorizontal: 8,
  },
  categoryCardImage: {
    width: '100%',
    height: 80,
  },
  flashContainer: {
    marginHorizontal: 20,
    marginTop: 24,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  flashHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flashTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  flashBadge: {
    fontWeight: 'bold',
    fontSize: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  flashHeading: {
    fontSize: 15,
  },
  timerContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  timerText: {
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  flashDesc: {
    fontSize: 12.5,
    marginTop: 8,
    lineHeight: 18,
  },
  offersScroll: {
    paddingHorizontal: 20,
    gap: 15,
  },
  offerCard: {
    width: width - 80,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
  },
  offerBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  offerBadgeText: {
    color: '#10B981',
    fontSize: 9,
    letterSpacing: 0.5,
  },
  offerTextContainer: {
    marginBottom: 12,
  },
  offerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  offerSubtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  offerCodeBadge: {
    borderWidth: 1,
    borderStyle: 'dashed',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  offerCodeText: {
    fontSize: 12,
    letterSpacing: 0.5,
  },
  restaurantGrid: {
    paddingHorizontal: 20,
    gap: 20,
  },
  restaurantCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: 190,
    width: '100%',
  },
  restaurantImage: {
    height: '100%',
    width: '100%',
  },
  offerOverlay: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  offerOverlayText: {
    color: '#FFFFFF',
    fontSize: 13,
  },
  ratingOverlay: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  ratingOverlayText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  restaurantInfo: {
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  restaurantName: {
    fontSize: 18,
    lineHeight: 22,
  },
  distanceText: {
    fontSize: 13,
    fontWeight: '600',
  },
  cuisineText: {
    fontSize: 13,
    marginTop: 4,
  },
  cardDivider: {
    borderBottomWidth: 1,
    marginVertical: 12,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  locationLabel: {
    fontSize: 12,
  },
  priceText: {
    fontSize: 14,
  },
  skeletonCard: {
    height: 260,
    borderRadius: 20,
    marginBottom: 20,
    opacity: 0.15,
  },
});
