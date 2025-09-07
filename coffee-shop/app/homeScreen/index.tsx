import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import * as Location from 'expo-location';
import SearchBar from '@/components/SearchBar';
import PromoSection from '@/components/PromoSection';
import CategoryButtons from '@/components/CategoryButtons';
import CoffeeList from '@/components/CoffeeList';

const HomeScreen = ({ navigation }: any) => {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all coffee');

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    })();
  }, []);

  return (
    <View className="flex-1 bg-gray-50">
      <View className="px-4 pt-4">
        <Text className="text-gray-500 text-sm">Your location</Text>
        {errorMsg ? (
          <Text className="text-gray-800 font-semibold">{errorMsg}</Text>
        ) : location ? (
          <Text className="text-gray-800 font-semibold">
            {location.coords.latitude.toFixed(4)}, {location.coords.longitude.toFixed(4)}
          </Text>
        ) : (
          <Text className="text-gray-800 font-semibold">Getting location...</Text>
        )}
        
        <SearchBar onFilterPress={() => console.log('Filter pressed')} />
      </View>

      <ScrollView>
        <PromoSection />
        <CategoryButtons 
          selectedCategory={selectedCategory} 
          onCategoryChange={setSelectedCategory} 
        />
        <CoffeeList 
          category={selectedCategory} 
          onItemPress={(item) => navigation.navigate('ItemDetails', { item })} 
        />
      </ScrollView>
    </View>
  );
};

export default HomeScreen;