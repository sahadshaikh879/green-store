import React from 'react';
import { View, TextInput, Image } from 'react-native';
import { useAppTheme } from '@/theme/theme';

interface SearchBarProps {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChangeText, placeholder = "Search" }) => {
  const { colors } = useAppTheme();
  
  return (
    <View style={{
        width: '100%', // Changed from flex: 1 to ensure it doesn't collapse in vertical containers
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: 'transparent', 
        borderRadius: 12, 
        borderWidth: 1, 
        borderColor: colors.text, 
        paddingHorizontal: 16, 
        height: 45
    }}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        style={{flex: 1, fontSize: 16, color: colors.text, paddingVertical: 0}}
        value={value}
        onChangeText={onChangeText}
      />
      <Image
        source={require('@/assets/images/search.png')}
        style={{width: 18, height: 18, tintColor: colors.black}}
      />
    </View>
  );
};

export default SearchBar;
