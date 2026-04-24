import React from 'react';
import { Tabs } from 'expo-router';
import CustomTabBar from '@/components/navigation/CustomTabBar';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false, // Cleaner SS style
      }}>
      <Tabs.Screen
        name="products/index"
        options={{
          title: 'Products',
        }}
      />
      <Tabs.Screen
        name="cart/index"
        options={{
          title: 'Cart',
        }}
      />
    </Tabs>
  );
}
