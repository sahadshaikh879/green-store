import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { setItemAsyncStorage, getItemAsyncStorage } from '@/utils/asyncStorage';
import { useSnackbar } from './SnackbarContext';

export interface CartItem {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    totalAmount: number;
}

type CartAction = 
    | { type: 'ADD_TO_CART'; product: any; quantity: number }
    | { type: 'REMOVE_FROM_CART'; id: number }
    | { type: 'UPDATE_QUANTITY'; id: number; quantity: number }
    | { type: 'CLEAR_CART' }
    | { type: 'RESTORE_CART'; items: CartItem[] };

interface CartContextType extends CartState {
    addItem: (product: any, quantity?: number) => void;
    removeItem: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const calculateTotal = (items: CartItem[]) => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
        case 'ADD_TO_CART': {
            const existingIndex = state.items.findIndex(item => item.id === action.product.id);
            let newItems;
            const quantityToAdd = action.quantity || 1;
            
            if (existingIndex >= 0) {
                newItems = state.items.map((item, index) => 
                    index === existingIndex ? { ...item, quantity: item.quantity + quantityToAdd } : item
                );
            } else {
                newItems = [...state.items, { ...action.product, quantity: quantityToAdd }];
            }
            return {
                ...state,
                items: newItems,
                totalAmount: calculateTotal(newItems),
            };
        }
        case 'REMOVE_FROM_CART': {
            const newItems = state.items.filter(item => item.id !== action.id);
            return {
                ...state,
                items: newItems,
                totalAmount: calculateTotal(newItems),
            };
        }
        case 'UPDATE_QUANTITY': {
            const newItems = state.items.map(item => 
                item.id === action.id ? { ...item, quantity: action.quantity } : item
            ).filter(item => item.quantity > 0);
            return {
                ...state,
                items: newItems,
                totalAmount: calculateTotal(newItems),
            };
        }
        case 'CLEAR_CART':
            return {
                items: [],
                totalAmount: 0,
            };
        case 'RESTORE_CART':
            return {
                items: action.items,
                totalAmount: calculateTotal(action.items),
            };
        default:
            return state;
    }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const { showSnackbar } = useSnackbar();
    const [state, dispatch] = useReducer(cartReducer, {
        items: [],
        totalAmount: 0,
    });

    useEffect(() => {
        const bootstrapAsync = async () => {
            const savedItems = await getItemAsyncStorage<CartItem[]>('cartItems');
            if (savedItems) {
                dispatch({ type: 'RESTORE_CART', items: savedItems });
            }
        };
        bootstrapAsync();
    }, []);

    useEffect(() => {
        setItemAsyncStorage('cartItems', state.items);
    }, [state.items]);

    const addItem = (product: any, quantity: number = 1) => {
        dispatch({ type: 'ADD_TO_CART', product, quantity });
        showSnackbar(`${product.title} added to cart`, 'success', 'top');
    };

    const removeItem = (id: number) => {
        dispatch({ type: 'REMOVE_FROM_CART', id });
        showSnackbar('Product removed from cart', 'info', 'top');
    };

    const updateQuantity = (id: number, quantity: number) => {
        dispatch({ type: 'UPDATE_QUANTITY', id, quantity });
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
        // Removed generic clear message as it might be called silently
    };

    const cartContext = {
        ...state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
    };

    return (
        <CartContext.Provider value={cartContext}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
