import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, Callout, PROVIDER_GOOGLE } from 'react-native-maps';
import { Restaurant } from '@/constants/mockData';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { openDirections } from '@/app/(tabs)/map';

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
  const mapRef = useRef<MapView>(null);
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];

  useEffect(() => {
    if (selectedRestaurant && mapRef.current) {
      mapRef.current.animateToRegion(
        {
          latitude: selectedRestaurant.latitude,
          longitude: selectedRestaurant.longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        },
        1000
      );
    } else if (mapRef.current) {
      mapRef.current.animateToRegion(center, 1000);
    }
  }, [selectedRestaurant, center]);

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={StyleSheet.absoluteFill}
        initialRegion={center}
        showsUserLocation={true}
        showsMyLocationButton={false}
        customMapStyle={colorScheme === 'dark' ? darkMapStyle : []}
      >
        {restaurants.map((res) => {
          const isSelected = selectedRestaurant?.id === res.id;
          return (
            <Marker
              key={res.id}
              coordinate={{ latitude: res.latitude, longitude: res.longitude }}
              onPress={() => onSelectRestaurant(res)}
              pinColor={isSelected ? activeColors.primary : '#10B981'}
            >
              <Callout onPress={() => openDirections(res.latitude, res.longitude, res.name)}>
                <View style={styles.calloutContainer}>
                  <ThemedText style={styles.calloutTitle} type="defaultSemiBold">
                    {res.name}
                  </ThemedText>
                  <ThemedText style={[styles.calloutDescription, { color: activeColors.muted }]}>
                    {res.cuisine}
                  </ThemedText>
                  <ThemedText style={[styles.calloutAction, { color: activeColors.primary }]} type="defaultSemiBold">
                    Tap to Navigate ➔
                  </ThemedText>
                </View>
              </Callout>
            </Marker>
          );
        })}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  calloutContainer: {
    padding: 6,
    minWidth: 140,
    maxWidth: 200,
    alignItems: 'center',
  },
  calloutTitle: {
    fontSize: 13,
    textAlign: 'center',
  },
  calloutDescription: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 2,
  },
  calloutAction: {
    fontSize: 11,
    marginTop: 6,
    textAlign: 'center',
  },
});

// Sleek dark map style for premium dark mode aesthetics
const darkMapStyle = [
  {
    "elementType": "geometry",
    "stylers": [{ "color": "#212121" }]
  },
  {
    "elementType": "labels.icon",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#757575" }]
  },
  {
    "elementType": "labels.text.stroke",
    "stylers": [{ "color": "#212121" }]
  },
  {
    "featureType": "administrative",
    "elementType": "geometry",
    "stylers": [{ "color": "#757575" }]
  },
  {
    "featureType": "administrative.country",
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#9e9e9e" }]
  },
  {
    "featureType": "poi",
    "elementType": "geometry",
    "stylers": [{ "color": "#eeeeee" }]
  },
  {
    "featureType": "poi",
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#757575" }]
  },
  {
    "featureType": "road",
    "elementType": "geometry.fill",
    "stylers": [{ "color": "#2c2c2c" }]
  },
  {
    "featureType": "road",
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#8a8a8a" }]
  },
  {
    "featureType": "road.arterial",
    "elementType": "geometry",
    "stylers": [{ "color": "#373737" }]
  },
  {
    "featureType": "road.highway",
    "elementType": "geometry",
    "stylers": [{ "color": "#3c3c3c" }]
  },
  {
    "featureType": "water",
    "elementType": "geometry",
    "stylers": [{ "color": "#000000" }]
  },
  {
    "featureType": "water",
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#3d3d3d" }]
  }
];
