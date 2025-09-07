import React, { useState, useEffect } from 'react';
import { View, Text, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { CoffeeItem, OrderType } from '@/types';

const DeliveryScreen = ({ route }: any) => {
  const { item, orderType }: { item: CoffeeItem; orderType: OrderType } = route.params;
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        Alert.alert('Error', 'Location permission is required for delivery');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    })();
  }, []);

  if (orderType === 'pickup') {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50 p-4">
        <Text className="text-2xl font-bold text-gray-900 mb-4">Pickup Order</Text>
        <Text className="text-lg text-gray-700 text-center mb-6">
          Your {item.name} will be ready for pickup in 15 minutes at our main store.
        </Text>
        <Text className="text-gray-600 text-center">
          123 Coffee Street, Brew District
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <View className="absolute top-12 left-0 right-0 z-10 bg-white mx-4 p-4 rounded-lg shadow-md">
        <Text className="text-lg font-semibold text-gray-900">Your order is on the way!</Text>
        <Text className="text-gray-600">Estimated delivery time: 25 minutes</Text>
      </View>

      {location ? (
        <MapView
          className="flex-1"
          initialRegion={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
            }}
            title="Your location"
          />
          <Marker
            coordinate={{
              latitude: location.coords.latitude + 0.005,
              longitude: location.coords.longitude + 0.005,
            }}
            title="Coffee Shop"
            description="We're preparing your order here"
          />
        </MapView>
      ) : (
        <View className="flex-1 justify-center items-center">
          <Text className="text-gray-700">Loading map...</Text>
        </View>
      )}
    </View>
  );
};

export default DeliveryScreen;