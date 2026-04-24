import React, { createContext, useContext, useState, ReactNode, useCallback, useRef } from 'react';
import { View, Text, Animated, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface SnackbarContextType {
    showSnackbar: (
        message: string,
        type?: 'default' | 'success' | 'error' | 'warning' | 'info',
        position?: 'top' | 'bottom'
    ) => void;
}

const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined);

export function useSnackbar(): SnackbarContextType {
    const context = useContext(SnackbarContext);
    if (!context) {
        throw new Error('useSnackbar must be used within a SnackbarProvider');
    }
    return context;
}

export function SnackbarProvider({ children }: { children: ReactNode }) {
    const { colors } = useAppTheme();
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState('');
    const [type, setType] = useState<'default' | 'success' | 'error' | 'warning' | 'info'>('default');
    const [position, setPosition] = useState<'top' | 'bottom'>('top');
    
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(40)).current;

    const showSnackbar = useCallback((msg: string, t: 'default' | 'success' | 'error' | 'warning' | 'info' = 'default', pos: 'top' | 'bottom' = 'bottom') => {
        setMessage(msg);
        setType(t);
        setPosition(pos);
        setVisible(true);

        // Reset positions based on target position
        translateY.setValue(pos === 'top' ? -40 : 40);
        
        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 1,
                duration: 400,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: 0,
                duration: 400,
                useNativeDriver: true,
            })
        ]).start();

        // Auto hide after 3 seconds
        setTimeout(() => {
            hideSnackbar();
        }, 3000);
    }, []);

    const hideSnackbar = useCallback(() => {
        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: position === 'top' ? -40 : 40,
                duration: 300,
                useNativeDriver: true,
            })
        ]).start(() => {
            setVisible(false);
        });
    }, [position]);

    const getBgColor = () => {
        switch (type) {
            case 'success': return colors.primary;
            case 'error': return colors.error;
            case 'warning': return '#FF9500';
            case 'info': return colors.text;
            default: return '#333333';
        }
    };

    const getIcon = () => {
        switch (type) {
            case 'success': return 'check-circle';
            case 'error': return 'alert-circle';
            case 'warning': return 'alert';
            case 'info': return 'information';
            default: return 'bell';
        }
    };

    return (
        <SnackbarContext.Provider value={{ showSnackbar }}>
            {children}
            {visible && (
                <Animated.View 
                    style={[
                        styles.container, 
                        {
                            top: position === 'top' ? 60 : undefined,
                            bottom: position === 'bottom' ? 90 : undefined,
                            backgroundColor: getBgColor(),
                            opacity,
                            transform: [{ translateY }]
                        }
                    ]}
                >
                    <View style={styles.content}>
                        <MaterialCommunityIcons name={getIcon() as any} size={20} color={colors.white} style={styles.icon} />
                        <Text style={styles.text}>{message}</Text>
                    </View>
                    <TouchableOpacity onPress={hideSnackbar}>
                        <MaterialCommunityIcons name="close" size={20} color={colors.white} />
                    </TouchableOpacity>
                </Animated.View>
            )}
        </SnackbarContext.Provider>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 20,
        right: 20,
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 10000,
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    icon: {
        marginRight: 10,
    },
    text: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        flex: 1,
    },
});
