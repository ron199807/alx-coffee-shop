import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { CoffeeItem } from '../types';
import { coffeeItems } from '../data/coffeeData';

interface CoffeeListProps {
  category: string;
  onItemPress: (item: CoffeeItem) => void;
}

const CoffeeList: React.FC<CoffeeListProps> = ({ category, onItemPress }) => {
  const filteredCoffee = category === 'all coffee' 
    ? coffeeItems 
    : coffeeItems.filter(item => item.category === category);

  const renderCoffeeItem = ({ item }: { item: CoffeeItem }) => (
    <TouchableOpacity 
      className="bg-white rounded-xl p-3 mb-4 shadow-sm"
      onPress={() => onItemPress(item)}
    >
      <Image 
        source={item.image} 
        className="w-full h-40 rounded-lg mb-3"
        resizeMode="cover"
      />
      <View className="flex-row justify-between items-start mb-1">
        <Text className="text-lg font-semibold text-gray-900 flex-1 mr-2">
          {item.name}
        </Text>
        <Text className="text-lg font-bold text-brown-800">
          ${item.price.toFixed(2)}
        </Text>
      </View>
      <Text className="text-gray-600 text-sm mb-2" numberOfLines={2}>
        {item.description}
      </Text>
      <View className="flex-row items-center">
        <Text className="text-brown-600 text-sm">
          {item.category} • ⭐ {item.rating}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (filteredCoffee.length === 0) {
    return (
      <View className="flex-1 justify-center items-center py-10">
        <Text className="text-gray-500 text-lg">No coffee found in this category</Text>
      </View>
    );
  }

  return (
    <View className="px-4 pb-20">
      <Text className="text-xl font-bold text-gray-900 mb-4">
        {category === 'all coffee' ? 'All Coffees' : category.charAt(0).toUpperCase() + category.slice(1)}
      </Text>
      <FlatList
        data={filteredCoffee}
        renderItem={renderCoffeeItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default CoffeeList;