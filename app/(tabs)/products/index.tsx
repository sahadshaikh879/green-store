import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, FlatList, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import { Text } from 'react-native-paper';
import { useAppTheme } from '@/theme/theme';
import axiosInstance from '@/utils/axiosInstance';
import HomeHeader from '@/components/home/HomeHeader';
import HeroBanner from '@/components/home/HeroBanner';
import ProductCard from '@/components/product/ProductCard';
import Loader from '@/components/shared/Loader';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '@/context/CartContext';

export default function ProductsScreen() {
    const { colors } = useAppTheme();
    const { addItem } = useCart();
    const [products, setProducts] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    // Fetch data logic
    const fetchData = useCallback(async (query = '', category = 'All') => {
        try {
            setLoading(true);
            let endpoint = '/products';
            
            if (query) {
                endpoint = `/products/search?q=${query}`;
            } else if (category !== 'All') {
                endpoint = `/products/category/${category}`;
            }
            
            const [prodRes, catRes] = await Promise.all([
                axiosInstance.get(endpoint),
                categories.length === 0 ? axiosInstance.get('/products/categories') : Promise.resolve({ data: categories })
            ]);
            
            setProducts(prodRes.data.products);
            if (categories.length === 0) {
                const catData = Array.isArray(catRes.data) ? catRes.data : [];
                setCategories(['All', ...catData]);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [categories]);

    // Debounced search
    useEffect(() => {
        const handler = setTimeout(() => {
            fetchData(searchQuery, selectedCategory);
        }, 500); // 500ms debounce
        
        return () => clearTimeout(handler);
    }, [searchQuery, selectedCategory]);

    const onRefresh = () => {
        setRefreshing(true);
        fetchData(searchQuery, selectedCategory);
    };

    // Memoize the header to prevent re-renders losing focus on SearchBar
    const ListHeader = useMemo(() => (
        <View style={{ backgroundColor: colors.background, paddingBottom: 10 }}>
            {/* Keeping Search logic outside ListHeaderComponent often prevents focus issues in React Native */}
            {/* But since we use it inside, memoization is key. */}
            {!searchQuery && (
                <>
                    <HeroBanner />
                    <ScrollView 
                        horizontal 
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 15 }}
                    >
                        {categories.map((cat) => (
                            <TouchableOpacity
                                key={typeof cat === 'string' ? cat : cat.name}
                                onPress={() => setSelectedCategory(typeof cat === 'string' ? cat : cat.slug)}
                                style={{
                                    paddingHorizontal: 20,
                                    paddingVertical: 10,
                                    borderRadius: 20,
                                    backgroundColor: (typeof cat === 'string' ? cat : cat.slug) === selectedCategory ? colors.primary : colors.white,
                                    marginRight: 10,
                                    borderWidth: 1,
                                    borderColor: colors.lightBorder,
                                }}
                            >
                                <Text style={{ 
                                    color: (typeof cat === 'string' ? cat : cat.slug) === selectedCategory ? colors.white : colors.text,
                                    fontWeight: 'bold',
                                    fontSize: 14,
                                    textTransform: 'capitalize'
                                }}>
                                    {typeof cat === 'string' ? cat : cat.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </>
            )}

            <View style={{ paddingHorizontal: 16, marginTop: 5, marginBottom: 10 }}>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: colors.text }}>
                    {searchQuery ? `Results for "${searchQuery}"` : "Our Collections"}
                </Text>
            </View>
        </View>
    ), [colors, searchQuery, categories, selectedCategory]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
            {/* SearchBar remains static at the top to prevent focus loss on list re-renders */}
            <HomeHeader value={searchQuery} onChangeText={setSearchQuery} />
            
            <FlatList
                data={loading ? [] : products}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                ListHeaderComponent={ListHeader}
                renderItem={({ item }) => (
                    <ProductCard product={item} />
                )}
                columnWrapperStyle={{
                    justifyContent: 'space-between',
                    paddingHorizontal: 16,
                }}
                contentContainerStyle={{ paddingBottom: 100, flexGrow: 1 }}
                ListEmptyComponent={
                    loading ? (
                        <View style={{ height: 300, justifyContent: 'center' }}>
                            <Loader />
                        </View>
                    ) : (
                        <View style={{ flex: 1, alignItems: 'center', marginTop: 50 }}>
                            <Text style={{ color: colors.subText, fontSize: 16 }}>No products found</Text>
                        </View>
                    )
                }
                refreshing={refreshing}
                onRefresh={onRefresh}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}
