import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/theme';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';

export default function RootIndex() {
    const { colors } = useAppTheme();
    const { token, isLoading } = useAuth();

    useEffect(() => {
        if (!isLoading) {
            if (token) {
                router.replace('/(tabs)/products');
            } else {
                router.replace('/(auth)/login');
            }
        }
    }, [isLoading, token]);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.white }}>
            <ActivityIndicator size="large" color={colors.primary} />
        </View>
    );
}
