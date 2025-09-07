import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface Promo {
  id: string;
  title: string;
  description: string;
  image: any;
  discount: string;
}

const promos: Promo[] = [
  {
    id: '1',
    title: 'Weekend Special',
    description: 'Get 20% off on all lattes this weekend',
    image: require('../assets/images/promo.png'),
    discount: '20% OFF'
  },
  {
    id: '2',
    title: 'Morning Boost',
    description: 'Buy one get one free on espresso before 10 AM',
    image: require('../assets/images/promo.png'),
    discount: 'BOGO'
  },
  {
    id: '3',
    title: 'New Flavor Alert',
    description: 'Try our new seasonal pumpkin spice latte',
    image: require('../assets/images/promo.png'),
    discount: 'NEW'
  }
];

const PromoSection: React.FC = () => {
  return (
    <View className="mb-6">
      <Text className="text-xl font-bold text-gray-900 px-4 mb-3">Special Offers</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        className="px-4"
      >
        {promos.map((promo) => (
          <TouchableOpacity 
            key={promo.id}
            className="relative mr-4 rounded-xl overflow-hidden"
            style={{ width: width * 0.8 }}
          >
            <Image 
              source={promo.image} 
              className="w-full h-40"
              resizeMode="cover"
            />
            <View className="absolute bottom-0 left-0 right-0 bg-black/50 p-3">
              <View className="absolute top-3 right-3 bg-red-600 px-2 py-1 rounded">
                <Text className="text-white text-xs font-bold">{promo.discount}</Text>
              </View>
              <Text className="text-white font-bold text-lg">{promo.title}</Text>
              <Text className="text-white text-sm">{promo.description}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default PromoSection;
