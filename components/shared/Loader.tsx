import React from 'react';
import { View, ActivityIndicator, StyleSheet, Modal } from 'react-native';
import { useAppTheme } from '@/theme/theme';

interface LoaderProps {
    overlay?: boolean;
    size?: 'small' | 'large';
}

const Loader: React.FC<LoaderProps> = ({ overlay = false, size = 'large' }) => {
  const { colors } = useAppTheme();
  
  if (overlay) {
      return (
          <Modal transparent animationType="fade" visible={true}>
              <View style={styles.overlay}>
                  <View style={styles.card}>
                    <ActivityIndicator size={size} color={colors.primary} />
                  </View>
              </View>
          </Modal>
      );
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={colors.primary} />
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        padding: 25,
        backgroundColor: 'white',
        borderRadius: 16,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    }
});

export default Loader;
