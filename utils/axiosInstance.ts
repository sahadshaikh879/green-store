import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { Platform } from 'react-native';
import { getItemAsyncStorage, clearAllAsyncStorage } from './asyncStorage';
import ENV from "@/utils/env";
import { router } from 'expo-router';
import { ROUTES } from "@/utils/routes";

const axiosInstance: AxiosInstance = axios.create({
    baseURL: ENV.BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        platform: Platform.OS,
    },
});

axiosInstance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        try {
            const token = await getItemAsyncStorage<string>('accessToken');
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            console.error('Error setting token in axios headers', error);
        }
        return config;
    },
    (error: any) => {
        return Promise.reject(error);
    },
);

axiosInstance.interceptors.response.use(
    (response: any) => response,
    async (error: any) => {
        if (error.response?.status === 401) {
            await clearAllAsyncStorage();
            router.push(ROUTES.LOGIN);
            return Promise.reject(new Error('Unauthorized'));
        } else {
            return Promise.reject(error);
        }
    }
);

export default axiosInstance;
