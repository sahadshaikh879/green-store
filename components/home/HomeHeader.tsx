import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import { useAppTheme } from '@/theme/theme';
import SearchBar from '@/components/shared/SearchBar';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSnackbar } from '@/context/SnackbarContext';
import { router } from 'expo-router';

interface HomeHeaderProps {
  value?: string;
  onChangeText?: (text: string) => void;
}

const HomeHeader: React.FC<HomeHeaderProps> = ({ value, onChangeText }) => {
  const { colors } = useAppTheme();
  const navigation = useNavigation<any>();
  const { signOut, user } = useAuth();
  const { clearCart } = useCart();
  const { showSnackbar } = useSnackbar();

  const handleLogout = async () => {
    await signOut();
    clearCart();
    showSnackbar('Logout Successfully', 'success', 'top');
    router.replace('/(auth)/login');
  };

  return (
    <View style={{ 
        backgroundColor: colors.background, 
        paddingHorizontal: 16, 
        paddingTop: 10,
        paddingBottom: 15,
        width: '100%',
        borderBottomWidth: 1,
        borderBottomColor: colors.lightBorder
    }}>
      {/* Row 1: Greeting & Logout */}
      <View style={{ 
          flexDirection: 'row', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: 15
      }}>
        <View>
            <Text style={{ fontSize: 13, color: colors.subText, marginBottom: 2 }}>Welcome back,</Text>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.text }}>
                {user?.firstName || 'Sahad'} {user?.lastName || 'Shaikh'}
            </Text>
        </View>
        <TouchableOpacity 
            onPress={handleLogout}
            style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 8,
                backgroundColor: '#FFF1F1',
            }}
        >
            <MaterialCommunityIcons name="logout" size={16} color={colors.error} style={{ marginRight: 6 }} />
            <Text style={{ fontSize: 12, fontWeight: 'bold', color: colors.error }}>LOGOUT</Text>
        </TouchableOpacity>
      </View>

      {/* Row 2: Search Bar */}
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
            <SearchBar 
                value={value} 
                onChangeText={onChangeText} 
                placeholder="Search fresh plants..." 
            />
        </View>
      </View>
    </View>
  );
};

export default HomeHeader;
