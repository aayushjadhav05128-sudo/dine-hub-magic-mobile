import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories, useRestaurants, Restaurant } from '@/constants/mockData';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ExploreScreen() {
  const restaurants = useRestaurants();
  const params = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>(restaurants);

  // Sync filtered restaurants when server data loads
  useEffect(() => {
    setFilteredRestaurants(restaurants);
  }, [restaurants]);

  // Set initial category filter if passed from Home Screen
  useEffect(() => {
    if (params.category && typeof params.category === 'string') {
      setSelectedCategory(params.category);
    }
  }, [params.category]);

  // Apply search query and category filters
  useEffect(() => {
    let result = restaurants;


    if (selectedCategory) {
      result = result.filter(r => r.category === selectedCategory);
    }

    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        r => 
          r.name.toLowerCase().includes(query) ||
          r.cuisine.toLowerCase().includes(query) ||
          r.location.toLowerCase().includes(query)
      );
    }

    setFilteredRestaurants(result);
  }, [searchQuery, selectedCategory]);

  const toggleCategory = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  const handleRestaurantPress = (id: string) => {
    router.push(`/restaurant/${id}`);
  };

  const renderRestaurantCard = ({ item }: { item: Restaurant }) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}
      activeOpacity={0.95}
      onPress={() => handleRestaurantPress(item.id)}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} contentFit="cover" />
      <View style={styles.cardInfo}>
        <View style={styles.cardHeaderRow}>
          <ThemedText style={styles.cardName} type="defaultSemiBold">
            {item.name}
          </ThemedText>
          <View style={styles.ratingBadge}>
            <IconSymbol size={12} name="star.fill" color="#fff" />
            <ThemedText style={styles.ratingText} type="defaultSemiBold">
              {item.rating}
            </ThemedText>
          </View>
        </View>
        
        <ThemedText style={[styles.cardCuisine, { color: activeColors.muted }]}>
          {item.cuisine}
        </ThemedText>
        
        <View style={styles.cardLocationRow}>
          <IconSymbol size={12} name="mappin.and.ellipse" color={activeColors.muted} />
          <ThemedText style={[styles.cardLocation, { color: activeColors.muted }]}>
            {item.location.split(',')[0]} • {item.distanceKm} km
          </ThemedText>
        </View>

        {item.offer ? (
          <View style={[styles.dealBadge, { backgroundColor: activeColors.background, borderColor: '#FED7AA' }]}>
            <IconSymbol size={12} name="paperplane.fill" color={activeColors.primary} />
            <ThemedText style={[styles.dealText, { color: activeColors.primary }]} type="defaultSemiBold">
              {item.offer}
            </ThemedText>
          </View>
        ) : null}

        <View style={[styles.cardDivider, { borderBottomColor: activeColors.border }]} />
        
        <View style={styles.cardFooterRow}>
          <ThemedText style={[styles.footerLabel, { color: activeColors.muted }]}>
            Average Price
          </ThemedText>
          <ThemedText style={styles.footerPrice} type="defaultSemiBold">
            ₹{item.priceForTwo} for two
          </ThemedText>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <IconSymbol size={48} name="magnifyingglass" color={activeColors.muted} />
      <ThemedText style={styles.emptyTitle} type="subtitle">
        No restaurants found
      </ThemedText>
      <ThemedText style={[styles.emptySubtitle, { color: activeColors.muted }]}>
        Try searching for something else or clearing your category filters.
      </ThemedText>
      {(searchQuery !== '' || selectedCategory !== null) && (
        <TouchableOpacity 
          style={[styles.clearBtn, { backgroundColor: activeColors.primary }]}
          onPress={() => {
            setSearchQuery('');
            setSelectedCategory(null);
          }}
        >
          <ThemedText style={styles.clearBtnText} type="defaultSemiBold">
            Reset Filters
          </ThemedText>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        
        {/* Search Header */}
        <View style={styles.searchHeader}>
          <View style={[styles.searchInputContainer, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}>
            <IconSymbol size={20} name="magnifyingglass" color={activeColors.muted} />
            <TextInput
              style={[styles.searchInput, { color: activeColors.text }]}
              placeholder="Search by restaurant, cuisine or location..."
              placeholderTextColor={activeColors.muted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCorrect={false}
            />
            {searchQuery !== '' && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <ThemedText style={[styles.clearQueryText, { color: activeColors.muted }]}>Clear</ThemedText>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Categories Filtering Horizontal Bar */}
        <View style={styles.filtersContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScroll}
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.filterPill,
                    {
                      backgroundColor: isSelected ? activeColors.primary : activeColors.card,
                      borderColor: isSelected ? activeColors.primary : activeColors.border,
                    }
                  ]}
                  onPress={() => toggleCategory(cat.id)}
                >
                  <ThemedText 
                    style={[
                      styles.filterLabel,
                      { color: isSelected ? '#fff' : activeColors.text }
                    ]}
                    type="defaultSemiBold"
                  >
                    {cat.emoji} {cat.label}
                  </ThemedText>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Results List */}
        <FlatList
          data={filteredRestaurants}
          keyExtractor={(item) => item.id}
          renderItem={renderRestaurantCard}
          ListEmptyComponent={renderEmptyState}
          contentContainerStyle={filteredRestaurants.length === 0 ? styles.emptyListContent : styles.listContent}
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
  searchHeader: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    height: 48,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 2,
    elevation: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 8,
  },
  clearQueryText: {
    fontSize: 13,
    fontWeight: '500',
  },
  filtersContainer: {
    paddingBottom: 12,
    paddingTop: 6,
  },
  filtersScroll: {
    paddingHorizontal: 16,
    gap: 10,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterLabel: {
    fontSize: 13,
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
  emptyListContent: {
    flex: 1,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 20,
    flexDirection: 'row',
    height: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  cardImage: {
    width: 120,
    height: '100%',
  },
  cardInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardName: {
    fontSize: 16,
    lineHeight: 20,
    flex: 1,
    marginRight: 6,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#48C479',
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
  cardLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  cardLocation: {
    fontSize: 12,
  },
  dealBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 0.5,
    marginTop: 4,
    gap: 4,
  },
  dealText: {
    fontSize: 11.5,
  },
  cardDivider: {
    borderBottomWidth: 1,
    marginVertical: 8,
  },
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerLabel: {
    fontSize: 11.5,
  },
  footerPrice: {
    fontSize: 13.5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: 40,
  },
  emptyTitle: {
    fontSize: 18,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 13.5,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 24,
  },
  clearBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  clearBtnText: {
    color: '#fff',
    fontSize: 14,
  },
});
