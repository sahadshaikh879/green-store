import { MD3LightTheme } from 'react-native-paper';

export const Colors = {
    primary: '#007537', // Accurate Botanical Green
    background: '#F9F9F9', // Accurate Background Gray from ECommerceApp
    surface: '#F5F5F5',
    text: '#1A1A1A',
    subText: '#6B6B6B',
    error: '#FF4D4D',
    success: '#009245',
    white: '#FFFFFF',
    black: '#000000',
    lightBorder: '#E8E8E8',
    placeholder: '#999999',
    overlay: 'rgba(0,0,0,0.5)',
};

export const theme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: Colors.primary,
        background: Colors.background,
        surface: Colors.surface,
        error: Colors.error,
        secondary: Colors.subText,
    },
    roundness: 12,
};

export const useAppTheme = () => {
    return {
        colors: Colors,
        theme,
    };
};
