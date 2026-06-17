import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, TextInput, Linking, Platform } from 'react-native';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories, useRestaurants, Restaurant } from '@/constants/mockData';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import MapContainer from '@/components/MapContainer';

export const openDirections = (latitude: number, longitude: number, label: string) => {
  const url = Platform.select({
    ios: `maps:0,0?q=${latitude},${longitude}(${encodeURIComponent(label)})`,
    android: `geo:0,0?q=${latitude},${longitude}(${encodeURIComponent(label)})`,
    web: `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`,
    default: `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`,
  });

  Linking.openURL(url).catch((err) => {
    console.error("Failed to open maps", err);
  });
};

const CITY_CENTERS = {
  Bengaluru: {
    latitude: 12.9716,
    longitude: 77.5946,
    latitudeDelta: 0.15,
    longitudeDelta: 0.15,
  },
  Mumbai: {
    latitude: 18.9750,
    longitude: 72.8258,
    latitudeDelta: 0.20,
    longitudeDelta: 0.20,
  },
};

export default function MapScreen() {
  const restaurants = useRestaurants();
  const params = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];
  const router = useRouter();

  const [city, setCity] = useState<'Bengaluru' | 'Mumbai'>('Bengaluru');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Handle incoming category param
  useEffect(() => {
    if (params.category && typeof params.category === 'string') {
      setSelectedCategory(params.category);
    }
  }, [params.category]);

  // Handle incoming restaurantId param to auto-select and auto-center
  useEffect(() => {
    if (params.restaurantId && typeof params.restaurantId === 'string' && restaurants.length > 0) {
      const found = restaurants.find((r) => r.id === params.restaurantId);
      if (found) {
        setSelectedRestaurant(found);
        if (found.location.toLowerCase().includes('bengaluru')) {
          setCity('Bengaluru');
        } else if (found.location.toLowerCase().includes('mumbai')) {
          setCity('Mumbai');
        }
      }
    }
  }, [params.restaurantId, restaurants]);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategory((prev) => (prev === categoryId ? null : categoryId));
    setSelectedRestaurant(null);
  };

  const filteredRestaurants = restaurants.filter((r) => {
    const matchesCity = r.location.toLowerCase().includes(city.toLowerCase());
    const matchesCategory = !selectedCategory || r.category === selectedCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      r.cuisine.toLowerCase().includes(searchQuery.toLowerCase().trim());
    return matchesCity && matchesCategory && matchesSearch;
  });

  const handleCardPress = (id: string) => {
    router.push(`/restaurant/${id}`);
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: activeColors.background }]}>
      
      {/* Real Google Map Component */}
      <MapContainer
        restaurants={filteredRestaurants}
        selectedRestaurant={selectedRestaurant}
        onSelectRestaurant={setSelectedRestaurant}
        center={CITY_CENTERS[city]}
      />

      <SafeAreaView style={styles.uiOverlay} pointerEvents="box-none">
        {/* Floating Search header & City Selector */}
        <View style={styles.floatingHeader} pointerEvents="box-none">
          <View style={[styles.searchContainer, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}>
            <IconSymbol size={18} name="magnifyingglass" color={activeColors.primary} />
            <TextInput
              style={[styles.searchInput, { color: activeColors.text }]}
              placeholder="Search trending dining spots..."
              placeholderTextColor={activeColors.muted}
              value={searchQuery}
              onChangeText={(text) => {
                setSearchQuery(text);
                setSelectedRestaurant(null);
              }}
              autoCorrect={false}
            />
          </View>

          {/* City Toggle Row */}
          <View style={styles.cityToggleRow}>
            {(['Bengaluru', 'Mumbai'] as const).map((c) => {
              const isSelected = city === c;
              return (
                <TouchableOpacity
                  key={c}
                  style={[
                    styles.cityPill,
                    {
                      backgroundColor: isSelected ? activeColors.primary : activeColors.card,
                      borderColor: isSelected ? activeColors.primary : activeColors.border,
                    }
                  ]}
                  onPress={() => {
                    setCity(c);
                    setSelectedRestaurant(null);
                  }}
                >
                  <IconSymbol 
                    size={14} 
                    name={isSelected ? "mappin.circle.fill" : "mappin.circle"} 
                    color={isSelected ? '#fff' : activeColors.text} 
                  />
                  <ThemedText style={{ color: isSelected ? '#fff' : activeColors.text, fontSize: 13 }} type="defaultSemiBold">
                    {c}
                  </ThemedText>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.bottomOverlay} pointerEvents="box-none">
          {/* Categories Bar */}
          <View style={styles.categoriesWrapper}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.categoryPill,
                      {
                        backgroundColor: isSelected ? activeColors.primary : activeColors.card,
                        borderColor: isSelected ? activeColors.primary : activeColors.border,
                      }
                    ]}
                    onPress={() => toggleCategory(cat.id)}
                  >
                    <ThemedText style={{ color: isSelected ? '#fff' : activeColors.text, fontSize: 13 }} type="defaultSemiBold">
                      {cat.emoji} {cat.label}
                    </ThemedText>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Selected Restaurant Floating Card */}
          {selectedRestaurant && (
            <TouchableOpacity
              style={[styles.floatingCard, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}
              activeOpacity={0.9}
              onPress={() => handleCardPress(selectedRestaurant.id)}
            >
              <Image source={{ uri: selectedRestaurant.image }} style={styles.cardImage} contentFit="cover" />
              <View style={styles.cardContent}>
                <View style={styles.cardHeaderRow}>
                  <ThemedText style={[styles.cardTitle, { color: activeColors.text }]} type="defaultSemiBold">
                    {selectedRestaurant.name}
                  </ThemedText>
                  <View style={styles.ratingBadge}>
                    <IconSymbol size={11} name="star.fill" color="#fff" />
                    <ThemedText style={styles.ratingText} type="defaultSemiBold">
                      {selectedRestaurant.rating}
                    </ThemedText>
                  </View>
                </View>
                <ThemedText style={[styles.cardCuisine, { color: activeColors.muted }]} numberOfLines={1}>
                  {selectedRestaurant.cuisine}
                </ThemedText>
                
                <View style={styles.cardFooter}>
                  <View style={{ flex: 1 }}>
                    <ThemedText style={[styles.cardOffer, { color: activeColors.primary }]} type="defaultSemiBold">
                      🎉 {selectedRestaurant.offer || 'Flat 30% OFF Bill'}
                    </ThemedText>
                    <ThemedText style={[styles.cardDistance, { color: activeColors.muted, marginTop: 2 }]}>
                      {selectedRestaurant.distanceKm} km away
                    </ThemedText>
                  </View>
                  <TouchableOpacity
                    style={[styles.directionsButton, { backgroundColor: activeColors.primary }]}
                    onPress={(e) => {
                      e.stopPropagation();
                      openDirections(selectedRestaurant.latitude, selectedRestaurant.longitude, selectedRestaurant.name);
                    }}
                  >
                    <IconSymbol size={12} name="paperplane.fill" color="#fff" />
                    <ThemedText style={styles.directionsButtonText} type="defaultSemiBold">
                      Navigate
                    </ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  uiOverlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  floatingHeader: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    height: 48,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
  },
  cityToggleRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  cityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  bottomOverlay: {
    width: '100%',
  },
  categoriesWrapper: {
    paddingVertical: 10,
  },
  categoriesScroll: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  floatingCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    borderWidth: 1,
    padding: 12,
    flexDirection: 'row',
    height: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  cardImage: {
    width: 96,
    height: '100%',
    borderRadius: 14,
  },
  cardContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16.5,
    flex: 1,
    marginRight: 6,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 3,
  },
  ratingText: {
    color: '#fff',
    fontSize: 11,
  },
  cardCuisine: {
    fontSize: 12.5,
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardOffer: {
    fontSize: 13,
  },
  cardDistance: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  directionsButtonText: {
    color: '#fff',
    fontSize: 12.5,
  },
});
