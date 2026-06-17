import React, { useRef } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];
  const router = useRouter();
  const scrollViewRef = useRef<ScrollView>(null);

  const handleBackPress = () => {
    router.replace('/');
  };

  const handleScrollToPastOrders = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  // Quick circular cards
  const quickCards = [
    { id: 'address', label: 'Saved\nAddress', icon: 'place', route: '/saved-addresses' },
    { id: 'payments', label: 'Payment\nModes', icon: 'credit-card', route: '/payment-modes' },
    { id: 'money', label: 'Swiggy\nMoney', icon: 'account-balance-wallet', route: '/swiggy-money' },
  ];

  // Curated Menu List (filtered as requested)
  const menuItems = [
    { id: 'vouchers', label: 'My Vouchers', icon: 'local-offer' },
    { id: 'favourites', label: 'Favourites', icon: 'favorite-border' },
    { id: 'rewards', label: 'Partner Rewards', icon: 'stars' },
    { id: 'contact', label: 'Allow restaurants to contact you', icon: 'chat-bubble-outline' },
    { id: 'terms', label: 'Terms & Policy', icon: 'description' },
    { id: 'about', label: 'About Us', icon: 'info-outline' },
  ];

  // Past Orders data
  const pastOrders = [
    {
      id: 'order-1',
      restaurantName: 'Meraki',
      location: 'Vashi',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=120',
      items: '1X Veg Fried Rice',
      date: 'March 20, 9:47 PM',
      total: 347,
    },
    {
      id: 'order-2',
      restaurantName: 'Burger King',
      location: 'Nerul',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=120',
      items: '1X Crispy Veg Double Patty Burger + Veg Cr...',
      date: 'February 4, 2:38 AM',
      total: 149,
    },
    {
      id: 'order-3',
      restaurantName: "Wendy's Burgers",
      location: 'Vashi',
      image: 'https://images.unsplash.com/photo-1534790566855-4cb788d389ec?q=80&w=120',
      items: '1X Smoky Bacon Burger + Fries',
      date: 'January 15, 1:12 PM',
      total: 299,
    },
  ];

  return (
    <ThemedView style={[styles.container, { backgroundColor: activeColors.background }]}>
      
      {/* Scrollable Content */}
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        
        {/* Peach Curved Header Block */}
        <View style={styles.peachHeaderContainer}>
          <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
            {/* Top Navigation Row */}
            <View style={styles.topRow}>
              <TouchableOpacity onPress={handleBackPress} style={styles.iconButton}>
                <MaterialIcons name="arrow-back" size={24} color="#000" />
              </TouchableOpacity>
              
              <View style={styles.rightHeaderActions}>
                <TouchableOpacity style={styles.helpButton}>
                  <ThemedText style={styles.helpText} type="defaultSemiBold">Help</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButton}>
                  <MaterialIcons name="more-vert" size={24} color="#000" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Profile Info */}
            <View style={styles.profileInfoContainer}>
              <ThemedText style={styles.userNameText} type="title">
                Aayush
              </ThemedText>
              <ThemedText style={styles.userPhoneText}>
                +91 - 9136963301
              </ThemedText>
            </View>
          </SafeAreaView>
        </View>

        {/* Content Container (White Background area) */}
        <View style={styles.mainContentArea}>
          
          {/* Swiggy One Expired Card */}
          <TouchableOpacity style={[styles.oneCard, { borderColor: activeColors.border }]}>
            <View style={styles.oneCardTopRow}>
              <View style={styles.oneLogoWrapper}>
                <ThemedText style={styles.oneLogoText} type="defaultSemiBold">one</ThemedText>
                <View style={styles.expiredBadge}>
                  <ThemedText style={styles.expiredBadgeText} type="defaultSemiBold">EXPIRED</ThemedText>
                </View>
              </View>
              <MaterialIcons name="keyboard-arrow-down" size={24} color="#888" />
            </View>
            <ThemedText style={styles.oneCardTitle} type="defaultSemiBold">
              ₹50 saved with previous plan
            </ThemedText>
            <ThemedText style={styles.oneCardSubtitle}>
              Renew now to unlock exclusive benefits
            </ThemedText>
          </TouchableOpacity>

          {/* Quick Action Circular Cards */}
          <View style={styles.quickCardsRow}>
            {quickCards.map((card) => (
              <TouchableOpacity 
                key={card.id} 
                style={[styles.quickCard, { borderColor: activeColors.border }]}
                onPress={() => router.push(card.route as any)}
              >
                <View style={styles.quickCardIconCircle}>
                  <MaterialIcons name={card.icon as any} size={24} color="#000" />
                </View>
                <ThemedText style={styles.quickCardLabel} type="defaultSemiBold">
                  {card.label}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>

          {/* Menu Items List */}
          <View style={[styles.menuListContainer, { borderColor: activeColors.border }]}>
            {menuItems.map((item, index) => (
              <TouchableOpacity 
                key={item.id} 
                style={[
                  styles.menuItemRow,
                  index < menuItems.length - 1 && { borderBottomWidth: 1, borderBottomColor: '#F0F0F0' }
                ]}
              >
                <View style={styles.menuItemLeft}>
                  <MaterialIcons name={item.icon as any} size={22} color="#444" />
                  <ThemedText style={styles.menuItemLabel}>
                    {item.label}
                  </ThemedText>
                </View>
                <MaterialIcons name="chevron-right" size={20} color="#BBB" />
              </TouchableOpacity>
            ))}
          </View>

          {/* PAST ORDERS Section */}
          <View style={styles.pastOrdersContainer}>
            <ThemedText style={styles.pastOrdersTitle} type="defaultSemiBold">
              PAST ORDERS
            </ThemedText>

            {pastOrders.map((order) => (
              <View key={order.id} style={[styles.orderCard, { borderColor: activeColors.border }]}>
                {/* Restaurant info header */}
                <View style={styles.orderHeader}>
                  <Image source={{ uri: order.image }} style={styles.orderResImage} contentFit="cover" />
                  <View style={styles.orderResInfo}>
                    <ThemedText style={styles.orderResName} type="defaultSemiBold">
                      {order.restaurantName}
                    </ThemedText>
                    <ThemedText style={styles.orderResLoc}>
                      {order.location}
                    </ThemedText>
                  </View>
                  <View style={styles.deliveredBadgeRow}>
                    <ThemedText style={styles.deliveredText} type="defaultSemiBold">
                      Delivered
                    </ThemedText>
                    <MaterialIcons name="check-circle" size={16} color="#10B981" />
                  </View>
                </View>

                {/* Order detail text */}
                <ThemedText style={styles.orderItemsText}>
                  {order.items}
                </ThemedText>

                {/* Rating section */}
                <View style={styles.ratingsRow}>
                  <View style={styles.ratingColumn}>
                    <ThemedText style={styles.ratingSubTitle}>Your Food Rating</ThemedText>
                    <View style={styles.starsRow}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <MaterialIcons key={s} name="star-border" size={18} color="#CCC" />
                      ))}
                    </View>
                  </View>
                  <View style={styles.ratingColumn}>
                    <ThemedText style={styles.ratingSubTitle}>Delivery Rating</ThemedText>
                    <View style={styles.starsRow}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <MaterialIcons key={s} name="star-border" size={18} color="#CCC" />
                      ))}
                    </View>
                  </View>
                </View>

                {/* Reorder Button */}
                <TouchableOpacity style={styles.reorderButton}>
                  <ThemedText style={styles.reorderButtonText} type="defaultSemiBold">
                    REORDER &gt;
                  </ThemedText>
                </TouchableOpacity>

                {/* Footer details divider */}
                <View style={styles.orderCardDivider} />

                {/* Date & total */}
                <ThemedText style={styles.orderCardFooterText}>
                  Ordered: {order.date} • Bill Total: <ThemedText style={styles.orderCardFooterTotal} type="defaultSemiBold">₹{order.total}</ThemedText>
                </ThemedText>
              </View>
            ))}
          </View>
        </View>

      </ScrollView>

      {/* Floating Browse Past Orders button */}
      <TouchableOpacity 
        style={styles.browseFloatingButton}
        activeOpacity={0.8}
        onPress={handleScrollToPastOrders}
      >
        <ThemedText style={styles.browseFloatingText} type="defaultSemiBold">
          BROWSE PAST ORDERS
        </ThemedText>
      </TouchableOpacity>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100, // extra spacing for floating button
  },
  peachHeaderContainer: {
    backgroundColor: '#FFF2E8', // soft light peach matching Swiggy profile header
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingBottom: 28,
  },
  headerSafeArea: {
    width: '100%',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  iconButton: {
    padding: 8,
  },
  rightHeaderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  helpButton: {
    borderWidth: 1,
    borderColor: '#FC8019',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 5,
    backgroundColor: '#FFF',
  },
  helpText: {
    color: '#FC8019',
    fontSize: 13.5,
  },
  profileInfoContainer: {
    paddingHorizontal: 24,
    marginTop: 20,
  },
  userNameText: {
    fontSize: 24,
    color: '#000',
    fontWeight: 'bold',
  },
  userPhoneText: {
    fontSize: 13.5,
    color: '#666',
    marginTop: 4,
  },
  mainContentArea: {
    paddingHorizontal: 16,
    backgroundColor: '#FFF',
    marginTop: -16, // overlap slightly over peach curve
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 16,
  },
  oneCard: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  oneCardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  oneLogoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  oneLogoText: {
    fontSize: 22,
    color: '#E03546', // Swiggy One signature Red/Coral
    fontWeight: 'bold',
  },
  expiredBadge: {
    backgroundColor: '#FC8019',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  expiredBadgeText: {
    color: '#FFF',
    fontSize: 10,
  },
  oneCardTitle: {
    fontSize: 15,
    color: '#222',
    marginTop: 8,
  },
  oneCardSubtitle: {
    fontSize: 12.5,
    color: '#666',
    marginTop: 3,
  },
  quickCardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  quickCard: {
    width: (width - 50) / 3, // adjusted for 3 cards
    height: 90,
    borderWidth: 1,
    borderRadius: 18,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  quickCardIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  quickCardLabel: {
    fontSize: 10.5,
    color: '#333',
    textAlign: 'center',
    lineHeight: 13,
  },
  menuListContainer: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginBottom: 28,
  },
  menuItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuItemLabel: {
    fontSize: 14.5,
    color: '#333',
  },
  pastOrdersContainer: {
    marginTop: 10,
  },
  pastOrdersTitle: {
    fontSize: 12.5,
    color: '#666',
    letterSpacing: 0.5,
    marginBottom: 16,
  },
  orderCard: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },
  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderResImage: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  orderResInfo: {
    flex: 1,
    marginLeft: 12,
  },
  orderResName: {
    fontSize: 14.5,
    color: '#000',
  },
  orderResLoc: {
    fontSize: 12,
    color: '#666',
    marginTop: 1,
  },
  deliveredBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  deliveredText: {
    fontSize: 12,
    color: '#10B981',
  },
  orderItemsText: {
    fontSize: 13,
    color: '#555',
    marginTop: 12,
    paddingLeft: 2,
  },
  ratingsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingHorizontal: 2,
  },
  ratingColumn: {
    flex: 1,
  },
  ratingSubTitle: {
    fontSize: 11,
    color: '#888',
    marginBottom: 4,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 3,
  },
  reorderButton: {
    borderWidth: 1,
    borderColor: '#FC8019',
    backgroundColor: '#FFF8F2',
    borderRadius: 10,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  reorderButtonText: {
    color: '#FC8019',
    fontSize: 13,
  },
  orderCardDivider: {
    height: 1,
    backgroundColor: '#F3F3F3',
    marginVertical: 14,
  },
  orderCardFooterText: {
    fontSize: 11.5,
    color: '#666',
  },
  orderCardFooterTotal: {
    color: '#000',
    fontSize: 12,
  },
  browseFloatingButton: {
    position: 'absolute',
    bottom: 24,
    alignSelf: 'center',
    backgroundColor: '#000',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 4,
  },
  browseFloatingText: {
    color: '#FFF',
    fontSize: 13,
    letterSpacing: 0.2,
  },
});
