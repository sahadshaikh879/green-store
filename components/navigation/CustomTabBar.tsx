import React from 'react';
import { View, TouchableOpacity, Image, Platform } from 'react-native';
import { useAppTheme } from '@/theme/theme';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ROUTES } from '@/utils/routes';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CustomTabBar({ state, descriptors, navigation }: any) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();

  // Compact height: 60px base + safe area adjustment
  const barHeight = 60 + (insets.bottom > 0 ? insets.bottom / 2 : 0);

  return (
    <View style={{ 
      flexDirection: 'row', 
      backgroundColor: colors.white, 
      height: barHeight, 
      borderTopLeftRadius: 30, 
      borderTopRightRadius: 30,
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: -10 },
      shadowOpacity: 0.08,
      shadowRadius: 15,
      elevation: 25,
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      paddingHorizontal: 15,
      paddingBottom: insets.bottom > 0 ? insets.bottom / 2 : 0,
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      {/* Products Tab */}
      <TabItem 
        route={state.routes[0]} 
        isFocused={state.index === 0} 
        navigation={navigation} 
        descriptors={descriptors}
        colors={colors}
        iconSource={require('@/assets/images/home.png')}
      />

      {/* Floating Center Button */}
      <View style={{ width: 70, alignItems: 'center', justifyContent: 'center' }}>
          <TouchableOpacity 
            style={{
              position: 'absolute',
              top: -42, // Adjusted for more compact height
              width: 64,
              height: 64,
              borderRadius: 32,
              backgroundColor: colors.primary,
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: colors.primary,
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.3,
              shadowRadius: 10,
              elevation: 10,
              borderWidth: 4,
              borderColor: colors.white
            }}
            onPress={() => router.push(ROUTES.PRODUCTS)}
          >
            <MaterialCommunityIcons name="leaf" size={28} color={colors.white} />
          </TouchableOpacity>
      </View>

      {/* Cart Tab */}
      <TabItem 
        route={state.routes[1]} 
        isFocused={state.index === 1} 
        navigation={navigation} 
        descriptors={descriptors}
        colors={colors}
        iconSource={require('@/assets/images/shopping-cart.png')}
      />
    </View>
  );
}

function TabItem({ route, isFocused, navigation, descriptors, colors, iconSource }: any) {
    const onPress = () => {
        const event = navigation.emit({
          type: 'tabPress',
          target: route.key,
          canPreventDefault: true,
        });

        if (!isFocused && !event.defaultPrevented) {
          navigation.navigate(route.name);
        }
      };

      return (
        <TouchableOpacity
          onPress={onPress}
          style={{ 
            flex: 1, 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '100%'
          }}
        >
          <Image 
            source={iconSource} 
            style={{ 
                width: 24, 
                height: 24, 
                tintColor: isFocused ? colors.primary : colors.subText,
                opacity: isFocused ? 1 : 0.6
            }}
          />
          <View style={{ 
            width: 4, 
            height: 4, 
            borderRadius: 2, 
            backgroundColor: isFocused ? colors.primary : 'transparent',
            marginTop: 4
          }} />
        </TouchableOpacity>
      );
}
