import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

const OnboardingScreen = ({ navigation }: any) => {
  return (
    <View className="flex-1 justify-center items-center bg-white p-6">
      <Image 
        source={require('@/assets/images/Onboarding.png')} 
        className="w-80 h-80 mb-10"
        resizeMode="contain"
      />
      <Text className="text-3xl font-bold text-center text-brown-900 mb-4">
        Welcome to BrewPerfect
      </Text>
      <Text className="text-lg text-center text-gray-600 mb-10">
        Discover the perfect coffee for every moment. Freshly brewed with passion.
      </Text>
      <TouchableOpacity 
        className="bg-brown-800 py-4 px-8 rounded-full w-full"
        onPress={() => navigation.replace('Home')}
      >
        <Text className="text-white text-center text-lg font-semibold">Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OnboardingScreen;