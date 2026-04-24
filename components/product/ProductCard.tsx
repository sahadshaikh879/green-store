import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useAppTheme } from '@/theme/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; 

interface ProductCardProps {
  product: any;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { colors } = useAppTheme();

  const handlePress = () => {
    router.push({
        pathname: '/products/[id]',
        params: { id: product.id }
    });
  };

  return (
    <TouchableOpacity 
      activeOpacity={0.9}
      onPress={handlePress}
      style={{ width: CARD_WIDTH, marginBottom: 20 }}
    >
      <View
        style={{
          width: CARD_WIDTH,
          height: CARD_WIDTH * 1.05,
          backgroundColor: '#F5F5F5',
          borderRadius: 20,
          padding: 10,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Image
          source={{ uri: product.thumbnail }}
          style={{ width: '90%', height: '90%' }}
          resizeMode="contain"
        />
      </View>

      <View style={{ paddingTop: 8, paddingHorizontal: 4 }}>
        <Text style={{ fontSize: 12, color: colors.primary, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 2 }}>
            {product.category}
        </Text>
        <Text
          numberOfLines={1}
          style={{ fontSize: 15, fontWeight: '600', color: colors.text }}
        >
          {product.title}
        </Text>
        <Text
            style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: colors.primary,
                marginTop: 4
            }}
        >
            ${product.price}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;
