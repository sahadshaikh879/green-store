import React from 'react';
import { View, FlatList, TouchableOpacity, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { useAppTheme } from '@/theme/theme';
import { useCart } from '@/context/CartContext';
import CartItem from '@/components/cart/CartItem';
import CommonHeader from '@/components/shared/CommonHeader';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function CartScreen() {
    const { colors } = useAppTheme();
    const { items, totalAmount, clearCart } = useCart();

    const handleCheckout = () => {
        // Handle checkout logic
    };

    const renderEmptyCart = () => (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 }}>
            <MaterialCommunityIcons name="cart-off" size={80} color={colors.subText} style={{ opacity: 0.3 }} />
            <Text style={{ fontSize: 18, color: colors.subText, marginTop: 20 }}>Your cart is empty.</Text>
        </View>
    );

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }}>
            <CommonHeader title="CART" />

            <View style={{ flex: 1 }}>
                <FlatList
                    data={items}
                    renderItem={({ item }) => <CartItem item={item} />}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={{ 
                        paddingHorizontal: 16, 
                        paddingBottom: 120, // Increased to ensure it's not hidden under tab bar
                        flexGrow: 1 
                    }}
                    ListEmptyComponent={renderEmptyCart}
                    showsVerticalScrollIndicator={false}
                />
            </View>

            {items.length > 0 && (
                <View style={{
                    paddingHorizontal: 16,
                    paddingTop: 16,
                    paddingBottom: 100, // Adjusted for the Compact TabBar + Notch
                    backgroundColor: colors.white,
                    borderTopWidth: 1,
                    borderTopColor: colors.lightBorder,
                    shadowColor: colors.black,
                    shadowOffset: { width: 0, height: -4 },
                    shadowOpacity: 0.05,
                    shadowRadius: 10,
                    elevation: 10
                }}>
                    <View style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginBottom: 16,
                    }}>
                        <Text style={{ fontSize: 16, color: colors.subText }}>Subtotal</Text>
                        <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text }}>
                            ${totalAmount.toFixed(2)}
                        </Text>
                    </View>

                    <TouchableOpacity 
                        style={{
                            backgroundColor: colors.primary,
                            height: 56,
                            borderRadius: 12,
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                        activeOpacity={0.8}
                        onPress={handleCheckout}
                    >
                        <Text style={{
                            color: colors.white,
                            fontSize: 18,
                            fontWeight: 'bold',
                        }}>Proceed to Checkout</Text>
                        <MaterialCommunityIcons 
                            name="chevron-right" 
                            size={24} 
                            color={colors.white} 
                            style={{ position: 'absolute', right: 20 }}
                        />
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}
