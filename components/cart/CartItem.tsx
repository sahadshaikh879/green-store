import React from 'react';
import { View, Text, Image, TouchableOpacity, Animated } from 'react-native';
import { useAppTheme } from '@/theme/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useCart, CartItem as CartItemType } from '@/context/CartContext';
import Swipeable from 'react-native-gesture-handler/Swipeable';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { colors } = useAppTheme();
  const { updateQuantity, removeItem } = useCart();

  const itemSubtotal = (item.price * item.quantity).toFixed(2);

  const renderRightActions = (progress: any, dragX: any) => {
    const translateX = dragX.interpolate({
      inputRange: [-80, 0],
      outputRange: [0, 80],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View style={{ transform: [{ translateX }] }}>
        <TouchableOpacity
          onPress={() => removeItem(item.id)}
          style={{
            backgroundColor: '#FF3B30',
            width: 75,
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <MaterialCommunityIcons name="delete-outline" size={22} color="#fff" />
          <Text style={{ color: '#fff', fontSize: 11, fontWeight: '600' }}>Remove</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <Swipeable renderRightActions={renderRightActions} friction={2}>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
        backgroundColor: colors.white,
      }}>
        {/* Product Image */}
        <View style={{
          width: 90,
          height: 90,
          backgroundColor: colors.surface,
          borderRadius: 12,
          padding: 6,
          marginRight: 16,
        }}>
          <Image source={{ uri: item.thumbnail }} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
        </View>

        {/* Info and Actions */}
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text, flex: 1, marginRight: 8 }} numberOfLines={1}>
              {item.title}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: colors.primary }}>${item.price}</Text>
              <Text style={{ fontSize: 13, color: colors.subText, marginLeft: 8 }}>/ unit</Text>
          </View>

          <View style={{ 
            flexDirection: 'row', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            marginTop: 12 
          }}>
            {/* Quantity Controls */}
            <View style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              backgroundColor: '#F5F5F5',
              borderRadius: 8,
              paddingHorizontal: 8,
              paddingVertical: 4,
              gap: 15
            }}>
              <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                 <MaterialCommunityIcons name="minus" size={16} color={colors.text} />
              </TouchableOpacity>
              <Text style={{ fontSize: 15, fontWeight: 'bold', color: colors.text, minWidth: 20, textAlign: 'center' }}>
                  {item.quantity}
              </Text>
              <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                 <MaterialCommunityIcons name="plus" size={16} color={colors.text} />
              </TouchableOpacity>
            </View>

            {/* Item Subtotal */}
            <Text style={{ fontSize: 16, fontWeight: '800', color: colors.text }}>
              ${itemSubtotal}
            </Text>
          </View>
        </View>
      </View>
    </Swipeable>
  );
};

export default CartItem;
