import { RelativePathString } from 'expo-router';

// Static routes with proper typing
export const ROUTES = {
    LOGIN: "/(auth)/login" as RelativePathString,
    PRODUCTS: "/(tabs)/products" as RelativePathString,
    CART: "/(tabs)/cart" as RelativePathString,
    HOME: "/(tabs)/products" as RelativePathString, // Default home
} as const;

export const ROUTE_PARAMS = {
    PRODUCT_DETAILS: (id: string | number | undefined) => `/products/${id}` as RelativePathString,
};

export type Routes = keyof typeof ROUTES;
export type RouteParam = typeof ROUTE_PARAMS;
