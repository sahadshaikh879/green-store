import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/theme';

const HeroBanner = () => {
  const { colors } = useAppTheme();

  return (
    // Matching ECommerceApp: Using colors.background and specific spacing
    <View style={{ backgroundColor: colors.background, height: 180, position: 'relative', marginTop: 8 }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 24, zIndex: 10 }}>
        <Text style={{ fontSize: 22, color: colors.text, fontWeight: '500', lineHeight: 28 }}>Planta - shining your</Text>
        <Text style={{ fontSize: 22, color: colors.text, fontWeight: '500', lineHeight: 28 }}>little space</Text>
        
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginTop: 24 }}>
          <Text style={{ fontSize: 16, color: colors.primary, fontWeight: '500' }}>See New Arrivals</Text>
          <Image 
            source={require('@/assets/images/Vector1.png')} 
            style={{ width: 12, height: 12, marginLeft: 6, tintColor: colors.primary }} 
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      
      {/* Absolute positioned plant image */}
      <Image
        source={require('@/assets/images/herrobanner.png')}
        style={{ position: 'absolute', bottom: -15, right: -10, width: 320, height: 220, zIndex: 1 }}
        resizeMode="contain"
      />
    </View>
  );
};

export default HeroBanner;
