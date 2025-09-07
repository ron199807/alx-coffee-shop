import React from 'react';
import { View, TouchableOpacity, Text, ScrollView } from 'react-native';

interface CategoryButtonsProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = ['all coffee', 'espresso', 'machiato', 'latte', 'american'];

const CategoryButtons: React.FC<CategoryButtonsProps> = ({ 
  selectedCategory, 
  onCategoryChange 
}) => {
  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      className="px-4 py-2 mb-4"
    >
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          onPress={() => onCategoryChange(category)}
          className={`mr-3 px-4 py-2 rounded-full ${
            selectedCategory === category 
              ? 'bg-brown-800' 
              : 'bg-white border border-gray-200'
          }`}
        >
          <Text 
            className={`${
              selectedCategory === category 
                ? 'text-white' 
                : 'text-gray-800'
            } capitalize font-medium`}
          >
            {category === 'all coffee' ? 'All' : category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default CategoryButtons;