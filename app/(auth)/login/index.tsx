import React, { useState } from 'react';
import { View, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { useAuth } from '@/context/AuthContext';
import axiosInstance from '@/utils/axiosInstance';
import { useAppTheme } from '@/theme/theme';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';
import Loader from '@/components/shared/Loader';
import { useSnackbar } from '@/context/SnackbarContext';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

// Login Specific Color (Coral)
const LOGIN_PRIMARY = '#FF8383';

export default function LoginScreen() {
    const { colors } = useAppTheme();
    const { signIn } = useAuth();
    const { showSnackbar } = useSnackbar();
    
    const [username, setUsername] = useState('emilys'); 
    const [password, setPassword] = useState('emilyspass'); 
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    
    // Inline error states
    const [usernameError, setUsernameError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [generalError, setGeneralError] = useState('');

    const handleLogin = async () => {
        // Reset errors
        setUsernameError('');
        setPasswordError('');
        setGeneralError('');

        let hasError = false;
        if (!username) {
            setUsernameError('Username is required');
            hasError = true;
        }
        if (!password) {
            setPasswordError('Password is required');
            hasError = true;
        }

        if (hasError) return;

        setLoading(true);
        try {
            const response = await axiosInstance.post('/auth/login', {
                username: username, 
                password: password,
            });

            const { accessToken, ...user } = response.data;
            await signIn(accessToken, user);
            showSnackbar('Login Successfully', 'success', 'top');
            router.replace('/(tabs)/products');
        } catch (error: any) {
            console.error('Login error:', error);
            setGeneralError("Incorrect username or password. Try 'emilys' / 'emilyspass'.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1, backgroundColor: colors.white }}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
            <ScrollView 
                contentContainerStyle={{ flexGrow: 1 }}
                bounces={false}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Header Container */}
                <View style={{ width: width, height: 380, backgroundColor: LOGIN_PRIMARY }}>
                    <Image 
                        source={require('@/assets/images/Vector 2.png')}
                        style={{ width: '100%', height: '100%' }}
                        resizeMode="cover"
                    />
                    
                    {/* SVG Wave */}
                    <View style={{ 
                        position: 'absolute', 
                        bottom: -1, 
                        width: width, 
                        height: 120 
                    }}>
                        <Svg height="100%" width="100%" viewBox={`0 0 ${width} 120`} preserveAspectRatio="none">
                            <Path
                                d={`M0 100 C${width * 0.4} 100 ${width * 0.6} 20 ${width} 40 L${width} 120 L0 120 Z`}
                                fill={colors.white}
                            />
                        </Svg>
                    </View>
                </View>

                {/* Content Section */}
                <View style={{ paddingHorizontal: 32, marginTop: 5 }}>
                    <View style={{ marginBottom: 30 }}>
                        <Text style={{ fontSize: 32, fontWeight: '800', color: '#1A1A1A' }}>Sign in</Text>
                        <View style={{ height: 4.5, width: 65, backgroundColor: LOGIN_PRIMARY, marginTop: 4, borderRadius: 2 }} />
                    </View>

                    {/* General Error Message */}
                    {generalError ? (
                        <View style={{ 
                            backgroundColor: '#FFF1F1', 
                            padding: 12, 
                            borderRadius: 8, 
                            marginBottom: 20,
                            flexDirection: 'row',
                            alignItems: 'center'
                        }}>
                            <Feather name="alert-circle" size={16} color={colors.error} style={{ marginRight: 8 }} />
                            <Text style={{ color: colors.error, fontSize: 13, fontWeight: '600', flex: 1 }}>{generalError}</Text>
                        </View>
                    ) : null}

                    {/* Inputs */}
                    <View style={{ gap: 20 }}>
                        <View>
                            <Text style={{ fontSize: 15, fontWeight: '600', color: '#555', marginBottom: 6 }}>Username</Text>
                            <View style={{ 
                                flexDirection: 'row', 
                                alignItems: 'center', 
                                borderBottomWidth: 1.2, 
                                borderBottomColor: usernameError ? colors.error : '#F2F2F2',
                                height: 40
                            }}>
                                <Feather name="user" size={16} color={usernameError ? colors.error : "#ABB0BC"} />
                                <View style={{ width: 1, height: 14, backgroundColor: '#DDD', marginHorizontal: 12 }} />
                                <TextInput
                                    value={username}
                                    onChangeText={(text) => {
                                        setUsername(text);
                                        if (usernameError) setUsernameError('');
                                    }}
                                    placeholder="Enter username"
                                    placeholderTextColor="#CCC"
                                    mode="flat"
                                    style={{ flex: 1, backgroundColor: 'transparent', height: 40, fontSize: 16 }}
                                    underlineColor="transparent"
                                    activeUnderlineColor="transparent"
                                    textColor="#1A1A1A"
                                    autoCapitalize="none"
                                />
                            </View>
                            {usernameError ? <Text style={{ color: colors.error, fontSize: 12, marginTop: 4 }}>{usernameError}</Text> : null}
                        </View>

                        <View>
                            <Text style={{ fontSize: 15, fontWeight: '600', color: '#555', marginBottom: 6 }}>Password</Text>
                            <View style={{ 
                                flexDirection: 'row', 
                                alignItems: 'center', 
                                borderBottomWidth: 1.2, 
                                borderBottomColor: passwordError ? colors.error : '#F2F2F2',
                                height: 40
                            }}>
                                <Feather name="lock" size={16} color={passwordError ? colors.error : "#ABB0BC"} />
                                <View style={{ width: 1, height: 14, backgroundColor: '#DDD', marginHorizontal: 12 }} />
                                <TextInput
                                    value={password}
                                    onChangeText={(text) => {
                                        setPassword(text);
                                        if (passwordError) setPasswordError('');
                                    }}
                                    secureTextEntry={!showPassword}
                                    placeholder="Enter password"
                                    placeholderTextColor="#CCC"
                                    mode="flat"
                                    style={{ flex: 1, backgroundColor: 'transparent', height: 40, fontSize: 16 }}
                                    underlineColor="transparent"
                                    activeUnderlineColor="transparent"
                                    textColor="#1A1A1A"
                                />
                                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                    <Feather 
                                        name={showPassword ? "eye" : "eye-off"} 
                                        size={16} 
                                        color="#ABB0BC" 
                                    />
                                </TouchableOpacity>
                            </View>
                            {passwordError ? <Text style={{ color: colors.error, fontSize: 12, marginTop: 4 }}>{passwordError}</Text> : null}
                        </View>
                    </View>

                    {/* Meta Actions */}
                    <View style={{ 
                        flexDirection: 'row', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        marginTop: 20
                    }}>
                        <TouchableOpacity 
                            onPress={() => setRememberMe(!rememberMe)}
                            style={{ flexDirection: 'row', alignItems: 'center' }}
                        >
                            <View style={{ 
                                width: 18, 
                                height: 18, 
                                borderRadius: 4, 
                                borderWidth: 1.5, 
                                borderColor: rememberMe ? LOGIN_PRIMARY : '#E0E0E0',
                                backgroundColor: rememberMe ? LOGIN_PRIMARY : 'transparent',
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginRight: 10
                            }}>
                                {rememberMe && <MaterialCommunityIcons name="check" size={14} color="white" />}
                            </View>
                            <Text style={{ fontSize: 14, color: '#444', fontWeight: '600' }}>Remember Me</Text>
                        </TouchableOpacity>

                        <TouchableOpacity>
                            <Text style={{ color: LOGIN_PRIMARY, fontSize: 14, fontWeight: '700' }}>Forgot Password?</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Button */}
                    <TouchableOpacity 
                        onPress={handleLogin}
                        disabled={loading}
                        style={{ 
                            backgroundColor: LOGIN_PRIMARY, 
                            height: 52, 
                            borderRadius: 12, 
                            justifyContent: 'center', 
                            alignItems: 'center',
                            marginTop: 45,
                            shadowColor: LOGIN_PRIMARY,
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.2,
                            shadowRadius: 8,
                            elevation: 4
                        }}
                    >
                        <Text style={{ color: 'white', fontSize: 17, fontWeight: '800' }}>Login</Text>
                    </TouchableOpacity>

                    {/* Signup footer */}
                    <View style={{ 
                        flexDirection: 'row', 
                        justifyContent: 'center', 
                        marginTop: 45,
                        marginBottom: 40
                    }}>
                        <Text style={{ color: '#9DA3B4', fontSize: 15 }}>Don’t have an Account ? </Text>
                        <TouchableOpacity>
                            <Text style={{ color: LOGIN_PRIMARY, fontWeight: 'bold', fontSize: 15 }}>Sign up</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            {loading && <Loader overlay={true} />}
        </KeyboardAvoidingView>
    );
}
