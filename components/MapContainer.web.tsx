import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Restaurant } from '@/constants/mockData';

interface MapContainerProps {
  restaurants: Restaurant[];
  selectedRestaurant: Restaurant | null;
  onSelectRestaurant: (restaurant: Restaurant) => void;
  center: { latitude: number; longitude: number; latitudeDelta: number; longitudeDelta: number };
}

export default function MapContainer({
  restaurants,
  selectedRestaurant,
  onSelectRestaurant,
  center,
}: MapContainerProps) {
  const lat = selectedRestaurant ? selectedRestaurant.latitude : center.latitude;
  const lng = selectedRestaurant ? selectedRestaurant.longitude : center.longitude;
  const zoom = selectedRestaurant ? 16 : 13;

  return (
    <View style={styles.container}>
      <iframe
        src={`https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`}
        style={{ width: '100%', height: '100%', border: 'none' }}
        allowFullScreen
        loading="lazy"
        title="Google Map"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
});
