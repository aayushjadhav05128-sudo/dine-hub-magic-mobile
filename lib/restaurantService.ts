import { apiFetch, API_BASE_URL } from './api';
import { Restaurant, Booking, restaurants as mockRestaurants } from '../constants/mockData';

export interface DjangoRestaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  image_url: string;
  offer_text: string;
  latitude?: number;
  longitude?: number;
}

export interface DjangoBooking {
  id: number;
  restaurant: number;
  restaurant_name: string;
  restaurant_image: string;
  booking_time: string;
  guests: number;
  created_at: string;
}

/**
 * Maps Django Restaurant model data to the Expo client React Native format
 */
const mapDjangoRestaurant = (djangoRes: DjangoRestaurant): Restaurant => {
  // Find matching mock restaurant to merge rich details (gallery, about, menu) if available
  const mockRes = mockRestaurants.find(
    (r) => r.name.toLowerCase() === djangoRes.name.toLowerCase()
  );

  return {
    id: String(djangoRes.id),
    name: djangoRes.name,
    cuisine: djangoRes.cuisine,
    location: mockRes?.location || 'Bandra West, Mumbai',
    distanceKm: mockRes?.distanceKm || 1.5,
    rating: djangoRes.rating,
    reviews: mockRes?.reviews || 150,
    priceForTwo: mockRes?.priceForTwo || 1200,
    image: djangoRes.image_url,
    category: mockRes?.category || 'fine-dining',
    offer: djangoRes.offer_text || undefined,
    trending: mockRes?.trending || false,
    gallery: mockRes?.gallery || [djangoRes.image_url],
    about: mockRes?.about || `A wonderful place to experience delicious ${djangoRes.cuisine} food.`,
    menu: mockRes?.menu || [
      {
        section: 'Popular Dishes',
        items: [
          { name: 'Special Platter', price: 450, desc: 'Chef’s recommended selection' },
          { name: 'House Beverage', price: 150, desc: 'Refreshing house blend' },
        ],
      },
    ],
    latitude: djangoRes.latitude ?? mockRes?.latitude ?? 12.9716,
    longitude: djangoRes.longitude ?? mockRes?.longitude ?? 77.5946,
  };
};

/**
 * Fetch all restaurants from Django backend (falls back to mock data on error)
 */
export async function getRestaurants(): Promise<Restaurant[]> {
  try {
    const data = await apiFetch<DjangoRestaurant[]>('/api/restaurants/');
    return data.map(mapDjangoRestaurant);
  } catch (error) {
    console.warn('Backend offline or error, using mock restaurants data:', error);
    return mockRestaurants;
  }
}

/**
 * Fetch a single restaurant by id
 */
export async function getRestaurantDetails(id: string): Promise<Restaurant | undefined> {
  try {
    const data = await apiFetch<DjangoRestaurant>(`/api/restaurants/${id}/`);
    return mapDjangoRestaurant(data);
  } catch (error) {
    console.warn(`Error fetching restaurant details for ID ${id}, searching mock data:`, error);
    return mockRestaurants.find((r) => r.id === id);
  }
}

/**
 * Fetch user's bookings from Django backend
 */
export async function fetchUserBookings(): Promise<Booking[]> {
  try {
    const data = await apiFetch<DjangoBooking[]>('/api/my-bookings/');
    return data.map((b) => ({
      id: `DHB-${b.id}`,
      restaurantId: String(b.restaurant),
      restaurantName: b.restaurant_name,
      restaurantImage: b.restaurant_image,
      restaurantLocation: 'Bandra West, Mumbai',
      date: b.booking_time.split(' at ')[0] || 'Today',
      timeSlot: b.booking_time.split(' at ')[1] || b.booking_time,
      guests: b.guests,
      status: 'Confirmed',
      createdAt: b.created_at,
    }));
  } catch (error) {
    console.warn('Error fetching bookings from Django, using empty list:', error);
    return [];
  }
}

/**
 * Create a new booking in Django backend
 */
export async function createDjangoBooking(
  restaurantId: string,
  timeSlot: string,
  guests: number
): Promise<{ status: string; message: string }> {
  return apiFetch<{ status: string; message: string }>('/api/bookings/', {
    method: 'POST',
    body: JSON.stringify({
      restaurant_id: Number(restaurantId),
      time: timeSlot,
      guests: guests,
    }),
  });
}
