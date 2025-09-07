import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { CoffeeItem, OrderType } from '@/types';

const OrderScreen = ({ route, navigation }: any) => {
  const { item }: { item: CoffeeItem } = route.params;
  const [orderType, setOrderType] = useState<OrderType>('delivery');

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold text-gray-900 mb-6">Complete Your Order</Text>

      <View className="bg-white rounded-lg p-4 mb-6">
        <Text className="text-lg font-semibold text-gray-900 mb-2">Order Type</Text>
        <View className="flex-row">
          <TouchableOpacity
            className={`flex-1 py-3 rounded-l-lg ${
              orderType === 'delivery' ? 'bg-brown-800' : 'bg-gray-200'
            }`}
            onPress={() => setOrderType('delivery')}
          >
            <Text
              className={`text-center ${
                orderType === 'delivery' ? 'text-white' : 'text-gray-800'
              }`}
            >
              Delivery
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-3 rounded-r-lg ${
              orderType === 'pickup' ? 'bg-brown-800' : 'bg-gray-200'
            }`}
            onPress={() => setOrderType('pickup')}
          >
            <Text
              className={`text-center ${
                orderType === 'pickup' ? 'text-white' : 'text-gray-800'
              }`}
            >
              Pick Up
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="bg-white rounded-lg p-4 mb-6">
        <Text className="text-lg font-semibold text-gray-900 mb-4">Order Summary</Text>
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-600">{item.name}</Text>
          <Text className="text-gray-900">${item.price.toFixed(2)}</Text>
        </View>
        <View className="flex-row justify-between mt-4 pt-4 border-t border-gray-200">
          <Text className="text-lg font-semibold text-gray-900">Total</Text>
          <Text className="text-lg font-semibold text-brown-800">${item.price.toFixed(2)}</Text>
        </View>
      </View>

      <TouchableOpacity 
        className="bg-brown-800 py-4 rounded-lg"
        onPress={() => navigation.navigate('Delivery', { item, orderType })}
      >
        <Text className="text-white text-center text-lg font-semibold">
          Continue to {orderType === 'delivery' ? 'Delivery' : 'Pickup'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default OrderScreen;