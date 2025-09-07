import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

interface SearchBarProps {
  onFilterPress: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onFilterPress }) => {
  return (
    <View className="flex-row items-center my-4">
      <View className="flex-1 flex-row items-center bg-white rounded-lg px-4 py-2 shadow-sm">
        <Icon name="search" size={20} color="#6B7280" />
        <TextInput
          placeholder="Search coffee..."
          className="ml-2 flex-1 text-gray-800"
        />
      </View>
      <TouchableOpacity 
        className="ml-2 bg-brown-800 p-3 rounded-lg"
        onPress={onFilterPress}
      >
        <Icon name="filter" size={20} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;