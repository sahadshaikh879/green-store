import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Dimensions, FlatList } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useAppTheme } from '@/theme/theme';
import axiosInstance from '@/utils/axiosInstance';
import CommonHeader from '@/components/shared/CommonHeader';
import Loader from '@/components/shared/Loader';
import ProductPurchaseFooter from '@/components/product/ProductPurchaseFooter';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams();
    const { colors } = useAppTheme();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);

    const fetchProduct = async () => {
        try {
            const response = await axiosInstance.get(`/products/${id}`);
            setProduct(response.data);
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const handleIncrement = () => setQuantity((prev) => prev + 1);
    const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const onScroll = (event: any) => {
        const slide = Math.ceil(event.nativeEvent.contentOffset.x / event.nativeEvent.layoutMeasurement.width);
        if (slide !== activeImageIndex) {
            setActiveImageIndex(slide);
        }
    };

    if (loading || !product) {
        return <Loader />;
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.white }}>
            <CommonHeader title={product.title} />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
                {/* Product Image Carousel */}
                <View style={{ width: width, height: width * 0.85, backgroundColor: colors.surface }}>
                    <FlatList 
                        data={product.images || [product.thumbnail]}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onScroll={onScroll}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <View style={{ width: width, height: width * 0.85, justifyContent: 'center', alignItems: 'center' }}>
                                <Image 
                                    source={{ uri: item }} 
                                    style={{ width: '85%', height: '85%' }} 
                                    resizeMode="contain" 
                                />
                            </View>
                        )}
                    />
                    
                    {/* Pagination Dots */}
                    {(product.images?.length > 1) && (
                        <View style={{ 
                            position: 'absolute', 
                            bottom: 15, 
                            flexDirection: 'row', 
                            width: '100%', 
                            justifyContent: 'center',
                            gap: 8
                        }}>
                            {product.images.map((_: any, index: number) => (
                                <View 
                                    key={index}
                                    style={{
                                        width: 8,
                                        height: 8,
                                        borderRadius: 4,
                                        backgroundColor: index === activeImageIndex ? colors.primary : '#D1D1D1'
                                    }}
                                />
                            ))}
                        </View>
                    )}
                </View>

                {/* Content */}
                <View style={{ paddingHorizontal: 20, paddingTop: 15 }}>
                    {/* Category & Stock */}
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <View style={{ backgroundColor: colors.primary, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 }}>
                            <Text style={{ color: colors.white, fontWeight: 'bold', fontSize: 10, textTransform: 'uppercase' }}>
                                {product.category}
                            </Text>
                        </View>
                        <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 12 }}>
                            {product.stock} items available
                        </Text>
                    </View>

                    {/* Title & Price */}
                    <View style={{ marginBottom: 15 }}>
                        <Text style={{ fontSize: 22, fontWeight: '700', color: colors.text }}>{product.title}</Text>
                        <Text style={{ fontSize: 20, fontWeight: '800', color: colors.primary, marginTop: 4 }}>${product.price}</Text>
                    </View>

                    {/* Description */}
                    <View style={{ marginTop: 5 }}>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 6 }}>Overview</Text>
                        <View style={{ height: 1, backgroundColor: colors.lightBorder, marginBottom: 8 }} />
                        <Text style={{ fontSize: 14, color: colors.subText, lineHeight: 22 }}>
                            {product.description}
                        </Text>
                    </View>

                    {/* Specs / Details */}
                    <View style={{ marginTop: 15 }}>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 6 }}>Specifications</Text>
                        <View style={{ height: 1, backgroundColor: colors.lightBorder, marginBottom: 8 }} />
                        
                        <DetailRow label="Brand" value={product.brand} colors={colors} />
                        <DetailRow label="Rating" value={`${product.rating} / 5`} colors={colors} />
                    </View>
                </View>
            </ScrollView>

            <ProductPurchaseFooter 
                product={product}
                quantity={quantity}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
            />
        </View>
    );
}

const DetailRow = ({ label, value, colors }: any) => (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
        <Text style={{ fontSize: 13, color: colors.subText }}>{label}</Text>
        <Text style={{ fontSize: 13, color: colors.text, fontWeight: '600' }}>{value}</Text>
    </View>
);
