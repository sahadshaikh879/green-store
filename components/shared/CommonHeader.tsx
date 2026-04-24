import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ROUTES } from '@/utils/routes';

interface CommonHeaderProps {
  title: string;
  rightIcon?: any;
  onRightPress?: () => void;
  rightIconSize?: number;
  hideBack?: boolean;
  showRight?: boolean;
}

const CommonHeader: React.FC<CommonHeaderProps> = ({ 
  title, 
  rightIcon, 
  onRightPress,
  rightIconSize = 24,
  hideBack = false,
  showRight = true,
}) => {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ backgroundColor: colors.background, paddingTop: insets.top }}>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 8,
        height: 60,
      }}>
        {hideBack ? (
          <View style={{ width: 48, height: 48, justifyContent: 'center' }} />
        ) : (
          <TouchableOpacity 
            style={{ width: 48, height: 48, justifyContent: 'center' }} 
            onPress={() => router.back()}
          >
            <MaterialCommunityIcons 
              name="chevron-left" 
              size={30} 
              color={colors.black} 
            />
          </TouchableOpacity>
        )}

        <Text 
          style={{
            flex: 1,
            textAlign: 'center',
            fontSize: 18,
            fontWeight: '600',
            color: colors.text,
            textTransform: 'uppercase',
          }} 
          numberOfLines={1} 
          ellipsizeMode="tail"
        >
          {title}
        </Text>

        {showRight ? (
          <TouchableOpacity 
            style={{ width: 48, height: 48, justifyContent: 'center', alignItems: 'flex-end' }}
            onPress={onRightPress || (() => router.push(ROUTES.CART))}
          >
            {rightIcon ? (
              <MaterialCommunityIcons 
                name={rightIcon} 
                size={rightIconSize} 
                color={colors.black} 
              />
            ) : (
                <MaterialCommunityIcons name="cart-outline" size={25} color={colors.primary} />
            )}
          </TouchableOpacity>
        ) : (
          <View style={{ width: 48, height: 48, justifyContent: 'center', alignItems: 'flex-end' }} />
        )}
      </View>
    </View>
  );
};

export default CommonHeader;
