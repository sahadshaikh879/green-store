import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { useAppTheme } from '@/theme/theme';
import { useCart } from '@/context/CartContext';
import { router } from 'expo-router';
import { ROUTES } from '@/utils/routes';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface ProductPurchaseFooterProps {
  product: any;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

const ProductPurchaseFooter: React.FC<ProductPurchaseFooterProps> = ({
  product,
  quantity,
  onIncrement,
  onDecrement,
}) => {
  const { colors } = useAppTheme();
  const { addItem } = useCart();
  const subtotal = (product.price * quantity).toFixed(2);

  const handleAddToCart = () => {
    addItem(product, quantity);
    router.push(ROUTES.CART);
  };

  return (
    <View style={{
      backgroundColor: colors.white,
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: Platform.OS === 'ios' ? 30 : 15, // Shorter padding
      borderTopWidth: 1,
      borderTopColor: colors.lightBorder,
    }}>
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center', // Balanced alignment
        marginBottom: 12,
      }}>
        <View>
          <Text style={{ fontSize: 12, color: colors.subText, marginBottom: 4 }}>Quantity: {quantity}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <TouchableOpacity 
              style={{
                width: 30,
                height: 30,
                borderWidth: 1,
                borderColor: colors.text,
                borderRadius: 6,
                justifyContent: 'center',
                alignItems: 'center',
              }} 
              onPress={onDecrement}
            >
              <MaterialCommunityIcons name="minus" size={18} color={colors.text} />
            </TouchableOpacity>
            <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, minWidth: 20, textAlign: 'center' }}>{quantity}</Text>
            <TouchableOpacity 
              style={{
                width: 30,
                height: 30,
                borderWidth: 1,
                borderColor: colors.text,
                borderRadius: 6,
                justifyContent: 'center',
                alignItems: 'center',
              }} 
              onPress={onIncrement}
            >
              <MaterialCommunityIcons name="plus" size={18} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ fontSize: 12, color: colors.subText }}>Subtotal</Text>
          <Text style={{ fontSize: 20, fontWeight: '800', color: colors.text }}>${subtotal}</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={{
          height: 48, // Shorter button
          borderRadius: 10,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: quantity > 0 ? colors.primary : colors.lightBorder
        }}
        activeOpacity={0.8}
        disabled={quantity === 0}
        onPress={handleAddToCart}
      >
        <Text style={{
          color: colors.white,
          fontSize: 15,
          fontWeight: 'bold',
          letterSpacing: 0.5,
        }}>ADD TO CART</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProductPurchaseFooter;
