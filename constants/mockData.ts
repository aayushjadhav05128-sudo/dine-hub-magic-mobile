import { useState, useEffect } from 'react';

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  distanceKm: number;
  rating: number;
  reviews: number;
  priceForTwo: number;
  image: string;
  category: string;
  offer?: string;
  trending?: boolean;
  gallery: string[];
  about: string;
  menu: { section: string; items: { name: string; price: number; desc?: string }[] }[];
  menuImages?: string[];
  amenities?: string[];
  aiInsights?: string[];
  latitude: number;
  longitude: number;
};

export const categories = [
  { id: "cafe", label: "Cafe", emoji: "☕" },
  { id: "fine-dining", label: "Fine Dining", emoji: "🍷" },
  { id: "buffet", label: "Buffet", emoji: "🍱" },
  { id: "family", label: "Family", emoji: "👨‍👩‍👧" },
  { id: "bar", label: "Bar", emoji: "🍸" },
  { id: "fast-food", label: "Fast Food", emoji: "🍔" },
];

export const restaurants: Restaurant[] = [
  {
    id: "vidyarthi-bhavan",
    name: "Vidyarthi Bhavan",
    cuisine: "South Indian Breakfast",
    location: "Gandhi Bazaar, Basavanagudi, Bengaluru",
    distanceKm: 2.5,
    rating: 4.5,
    reviews: 4850,
    priceForTwo: 200,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=600",
    category: "family",
    offer: "Flat 15% OFF",
    trending: true,
    gallery: [
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=600",
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=600"
    ],
    about: "A legendary heritage vegetarian restaurant, famous for its crispy and thick Masala Dosa, filter coffee, and iconic bustling atmosphere.",
    menu: [
      {
        section: "Legendary Breakfast",
        items: [
          { name: "Special Masala Dosa", price: 65, desc: "Served with pure ghee and chutney" },
          { name: "Rava Dosa", price: 75, desc: "Crispy semolina crepe" },
          { name: "Idli (2 Pcs)", price: 35, desc: "Soft, steamed rice cakes" },
          { name: "Filter Coffee", price: 25, desc: "Authentic decoction brew" }
        ]
      }
    ],
    menuImages: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600"
    ],
    amenities: ["Reservation available", "Free wifi", "Pet friendly", "SwiggyPay accepted"],
    aiInsights: ["What's the vibe like?", "Show me real photos and reviews", "Is there Live music?", "Is it kid-friendly?"],
    latitude: 12.9439,
    longitude: 77.5738
  },
  {
    id: "toit-brewpub",
    name: "Toit Brewpub",
    cuisine: "Microbrewery • Italian • American",
    location: "100 Feet Rd, Indiranagar, Bengaluru",
    distanceKm: 6.8,
    rating: 4.6,
    reviews: 12450,
    priceForTwo: 2000,
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=600",
    category: "bar",
    offer: "Flat 20% OFF",
    trending: true,
    gallery: [
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=600",
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=600"
    ],
    about: "Bengaluru's favorite microbrewery offering world-class craft beers, wood-fired pizzas, and a lively, pet-friendly atmosphere.",
    menu: [
      {
        section: "Craft Brews",
        items: [
          { name: "Toit Weiss-Decision", price: 350, desc: "Hefeweizen, banana & clove notes" },
          { name: "Basmati Blonde", price: 350, desc: "Light, refreshing golden ale" }
        ]
      },
      {
        section: "Woodfired Pizza",
        items: [
          { name: "Toit Pepperoni", price: 650, desc: "Spicy pepperoni, mozzarella, tomato" },
          { name: "The Tintin Pizza", price: 580, desc: "Classic Margherita with fresh basil" }
        ]
      }
    ],
    menuImages: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600"
    ],
    amenities: ["Reservation available", "Free wifi", "Pet friendly", "SwiggyPay accepted"],
    aiInsights: ["What's the vibe like?", "Show me real photos and reviews", "Is there Live music?", "Is it kid-friendly?"],
    latitude: 12.9791,
    longitude: 77.6408
  },
  {
    id: "truffles",
    name: "Truffles",
    cuisine: "Burgers • Continental • Fast Food",
    location: "Koramangala 5th Block, Bengaluru",
    distanceKm: 4.2,
    rating: 4.4,
    reviews: 9540,
    priceForTwo: 900,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600",
    category: "fast-food",
    offer: "Flat 25% OFF",
    trending: true,
    gallery: [
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600",
      "https://images.unsplash.com/photo-1534790566855-4cb788d389ec?q=80&w=600"
    ],
    about: "Known for serving some of the best monster-sized burgers, steaks, and decadent milkshakes in Bengaluru.",
    menu: [
      {
        section: "Gourmet Burgers",
        items: [
          { name: "All American Cheese Burger", price: 280, desc: "Double patty, melted cheddar, pickles" },
          { name: "Truffle Chicken Burger", price: 310, desc: "House special sauce, crispy chicken" }
        ]
      },
      {
        section: "Desserts & Shakes",
        items: [
          { name: "Ferrero Rocher Shake", price: 210 },
          { name: "Death by Chocolate", price: 250 }
        ]
      }
    ],
    latitude: 12.9335,
    longitude: 77.6143
  },
  {
    id: "mtr",
    name: "Mavalli Tiffin Room (MTR)",
    cuisine: "Legendary Heritage South Indian",
    location: "Lal Bagh Main Rd, Mavalli, Bengaluru",
    distanceKm: 1.5,
    rating: 4.5,
    reviews: 6300,
    priceForTwo: 400,
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=600",
    category: "family",
    offer: "Flat 10% OFF",
    trending: false,
    gallery: [
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=600",
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600"
    ],
    about: "Established in 1924, MTR is an iconic institution, famous for inventing the Rava Idli during WWII and serving authentic, multi-course Karnataka meals.",
    menu: [
      {
        section: "MTR Classics",
        items: [
          { name: "Signature Rava Idli", price: 60, desc: "Served with potato sagu and ghee" },
          { name: "MTR Special Meals", price: 280, desc: "Traditional multi-course south Indian thali" },
          { name: "Bisi Bele Bhath", price: 90, desc: "Spiced lentil rice with vegetables" }
        ]
      }
    ],
    latitude: 12.9554,
    longitude: 77.5861
  },
  {
    id: "karavalli",
    name: "Karavalli",
    cuisine: "Coastal South Indian & Seafood",
    location: "Residency Rd, Shanthala Nagar, Bengaluru",
    distanceKm: 3.1,
    rating: 4.7,
    reviews: 3200,
    priceForTwo: 3500,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600",
    category: "fine-dining",
    offer: "Flat 15% OFF",
    trending: true,
    gallery: [
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600",
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=600"
    ],
    about: "Nestled in Vivanta Bengaluru, Karavalli replicates a traditional coastal home, serving fine seafood curries, Malabar parottas, and coastal specialties.",
    menu: [
      {
        section: "Coastal Curries",
        items: [
          { name: "Karavalli Mutton Curry", price: 850, desc: "Slow-cooked in roasted coconut gravy" },
          { name: "Tiger Prawns Roast", price: 1100, desc: "Tossed in fiery mangalorean spices" },
          { name: "Appam (2 Pcs)", price: 120, desc: "Lace-edged fermented rice crepes" }
        ]
      }
    ],
    latitude: 12.9701,
    longitude: 77.6078
  },
  {
    id: "the-bombay-canteen",
    name: "The Bombay Canteen",
    cuisine: "Progressive Modern Indian",
    location: "Kamala Mills Compound, Lower Parel, Mumbai",
    distanceKm: 0.1,
    rating: 4.6,
    reviews: 8400,
    priceForTwo: 2400,
    image: "https://images.unsplash.com/photo-1585938338392-50a59970d2ee?q=80&w=600",
    category: "fine-dining",
    offer: "Flat 20% OFF",
    trending: true,
    gallery: [
      "https://images.unsplash.com/photo-1585938338392-50a59970d2ee?q=80&w=600",
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=600"
    ],
    about: "An award-winning restaurant celebrating India's diverse culinary culture with local, seasonal ingredients reinterpreted in modern ways.",
    menu: [
      {
        section: "Modern Plates",
        items: [
          { name: "Canteen Chettinad Duck", price: 780, desc: "Served with flaky malabari parotta" },
          { name: "Baroda House Khichdi", price: 580, desc: "Tempered with local grains and ghee" }
        ]
      }
    ],
    latitude: 19.0027,
    longitude: 72.8299
  },
  {
    id: "leopold-cafe",
    name: "Leopold Cafe",
    cuisine: "Multi-cuisine • Historic Cafe • Pub",
    location: "Colaba Causeway, Colaba, Mumbai",
    distanceKm: 8.5,
    rating: 4.2,
    reviews: 14500,
    priceForTwo: 1400,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600",
    category: "cafe",
    offer: "Flat 10% OFF",
    trending: false,
    gallery: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600",
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600"
    ],
    about: "Established in 1871, Leopold Cafe is an iconic historic pub and multi-cuisine restaurant, popular for its legacy, cold beer, and energetic vibe.",
    menu: [
      {
        section: "Cafe Eats",
        items: [
          { name: "Leopold Special Chicken Pasta", price: 490 },
          { name: "Fish and Chips", price: 520, desc: "Classic tartar sauce and fries" },
          { name: "Chilled Draught Mug", price: 250 }
        ]
      }
    ],
    latitude: 18.9222,
    longitude: 72.8316
  },
  {
    id: "britannia-and-co",
    name: "Britannia & Co. Restaurant",
    cuisine: "Parsi / Iranian Classics",
    location: "Ballard Estate, Fort, Mumbai",
    distanceKm: 7.2,
    rating: 4.3,
    reviews: 5800,
    priceForTwo: 1000,
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=600",
    category: "family",
    offer: "Flat 15% OFF",
    trending: true,
    gallery: [
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=600",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600"
    ],
    about: "Housed in a grand Renaissance-style building, Britannia is a legendary Parsi-Iranian cafe, famous for its secret-recipe Berry Pulav.",
    menu: [
      {
        section: "Parsi Specialties",
        items: [
          { name: "Mutton Berry Pulav", price: 650, desc: "Fluffy rice topped with iranian barberries" },
          { name: "Sali Boti", price: 480, desc: "Sweet & sour mutton gravy with matchstick potatoes" },
          { name: "Caramel Custard", price: 150 }
        ]
      }
    ],
    latitude: 18.9321,
    longitude: 72.8390
  },
  {
    id: "trishna",
    name: "Trishna",
    cuisine: "Mangalorean Seafood",
    location: "Kala Ghoda, Fort, Mumbai",
    distanceKm: 7.8,
    rating: 4.5,
    reviews: 7900,
    priceForTwo: 2800,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600",
    category: "fine-dining",
    offer: "Flat 20% OFF",
    trending: true,
    gallery: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600",
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600"
    ],
    about: "A globally acclaimed seafood destination, legendary for its signature Butter Pepper Garlic Crab and traditional Mangalorean recipes.",
    menu: [
      {
        section: "Signature Seafood",
        items: [
          { name: "Butter Pepper Garlic Crab", price: 2400, desc: "Priced by size, dripping in garlic butter" },
          { name: "Surmai Fry", price: 680, desc: "Kingfish pan-fried with coastal spices" },
          { name: "Neer Dosa (3 Pcs)", price: 90 }
        ]
      }
    ],
    latitude: 18.9273,
    longitude: 72.8317
  },
  {
    id: "shree-thaker-bhojanalay",
    name: "Shree Thaker Bhojanalay",
    cuisine: "Authentic Gujarati Thali",
    location: "Marine Lines, Kalbadevi, Mumbai",
    distanceKm: 6.5,
    rating: 4.7,
    reviews: 4900,
    priceForTwo: 1200,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600",
    category: "buffet",
    offer: "Flat 15% OFF",
    trending: false,
    gallery: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600"
    ],
    about: "Since 1945, serving the absolute finest unlimited Gujarati Thali in Mumbai, featuring multiple curries, dhoklas, hot rotis, and sweets.",
    menu: [
      {
        section: "Grand Thali",
        items: [
          { name: "Unlimited Gujarati Thali", price: 600, desc: "Dine-in unlimited thali experience" }
        ]
      }
    ],
    latitude: 18.9484,
    longitude: 72.8268
  }
];

export const offers = [
  { id: "1", title: "Flat 50% OFF", subtitle: "On total bill, up to ₹1500", code: "DINE50", colors: ["#FF7E40", "#FF4B6B"] },
  { id: "2", title: "Buy 1 Get 1", subtitle: "On cocktails & mocktails", code: "BOGO", colors: ["#FBBF24", "#D97706"] },
  { id: "3", title: "₹500 Cashback", subtitle: "Pay via UPI transactions", code: "UPI500", colors: ["#F43F5E", "#BE123C"] },
];

import { getRestaurants as fetchRestaurantsFromDjango, fetchUserBookings, createDjangoBooking } from '../lib/restaurantService';

// Mutable reference so getRestaurant(id) resolves the latest loaded data
export let restaurantsList: Restaurant[] = [...restaurants];

export function getRestaurant(id: string) {
  return restaurantsList.find((r) => r.id === id);
}

// Custom hook to dynamically fetch and update restaurants state from Django
export const useRestaurants = () => {
  const [data, setData] = useState<Restaurant[]>(restaurantsList);

  useEffect(() => {
    let active = true;
    fetchRestaurantsFromDjango().then((res) => {
      if (active) {
        restaurantsList = res;
        setData(res);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return data;
};

// In-Memory Bookings State
export type Booking = {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  restaurantLocation: string;
  date: string;
  timeSlot: string;
  guests: number;
  specialRequests?: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
};

let bookingsList: Booking[] = [
  {
    id: "DHB-8832",
    restaurantId: "saffron-house",
    restaurantName: "Saffron House",
    restaurantImage: "https://images.unsplash.com/photo-1585938338392-50a59970d2ee?q=80&w=600",
    restaurantLocation: "Bandra West, Mumbai",
    date: "Tomorrow",
    timeSlot: "08:30 PM",
    guests: 2,
    specialRequests: "Anniversary dinner, window table if possible",
    status: 'Confirmed',
    createdAt: new Date().toISOString(),
  }
];

const subscribers = new Set<() => void>();

export const getBookings = () => bookingsList;

export const addBooking = async (booking: Omit<Booking, 'id' | 'status' | 'createdAt'>) => {
  // 1. Create locally first for instant feedback
  const newBooking: Booking = {
    ...booking,
    id: `DHB-${Math.floor(1000 + Math.random() * 9000)}`,
    status: 'Confirmed',
    createdAt: new Date().toISOString(),
  };
  bookingsList = [newBooking, ...bookingsList];
  subscribers.forEach((cb) => cb());

  // 2. Sync to Django backend
  try {
    await createDjangoBooking(booking.restaurantId, `${booking.date} at ${booking.timeSlot}`, booking.guests);
    // Refresh list from server to get database ID
    const updatedBookings = await fetchUserBookings();
    if (updatedBookings.length > 0) {
      bookingsList = updatedBookings;
      subscribers.forEach((cb) => cb());
    }
  } catch (error) {
    console.warn('Could not sync booking with Django server:', error);
  }
  
  return newBooking;
};

export const cancelBooking = (id: string) => {
  bookingsList = bookingsList.map(b => b.id === id ? { ...b, status: 'Cancelled' as const } : b);
  subscribers.forEach((cb) => cb());
};

export const useBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>(bookingsList);
  
  useEffect(() => {
    const handleUpdate = () => setBookings([...bookingsList]);
    subscribers.add(handleUpdate);
    
    // Fetch initial list from Django backend
    fetchUserBookings().then((res) => {
      if (res.length > 0) {
        bookingsList = res;
        setBookings(res);
      }
    }).catch(err => console.warn("Error loading bookings from Django:", err));

    return () => {
      subscribers.delete(handleUpdate);
    };
  }, []);
  
  return bookings;
};

