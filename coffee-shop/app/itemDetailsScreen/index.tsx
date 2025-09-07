import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { CoffeeItem } from '@/types';

const ItemDetailsScreen = ({ route, navigation }: any) => {
  const { item }: { item: CoffeeItem } = route.params;

  return (
    <View className="flex-1 bg-white">
      <View className="relative">
        <Image source={item.image} className="w-full h-80" resizeMode="cover" />
        <TouchableOpacity 
          className="absolute top-12 left-4 bg-white p-2 rounded-full"
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView className="px-4 pt-4">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-2xl font-bold text-gray-900">{item.name}</Text>
          <Text className="text-xl font-bold text-brown-800">${item.price.toFixed(2)}</Text>
        </View>

        <Text className="text-gray-600 mb-4">{item.description}</Text>

        <View className="flex-row items-center mb-6">
          <Icon name="star" size={20} color="#F59E0B" />
          <Text className="text-gray-700 ml-1">{item.rating}</Text>
        </View>

        <TouchableOpacity 
          className="bg-brown-800 py-4 rounded-lg mb-6"
          onPress={() => navigation.navigate('Order', { item })}
        >
          <Text className="text-white text-center text-lg font-semibold">Order Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ItemDetailsScreen;