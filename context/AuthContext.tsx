import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { setItemAsyncStorage, getItemAsyncStorage, removeItemAsyncStorage } from '@/utils/asyncStorage';

interface AuthState {
    isLoading: boolean;
    token: string | null;
    user: any | null;
}

type AuthAction = 
    | { type: 'RESTORE_TOKEN'; token: string | null; user: any | null }
    | { type: 'SIGN_IN'; token: string; user: any }
    | { type: 'SIGN_OUT' };

interface AuthContextType extends AuthState {
    signIn: (token: string, user: any) => Promise<void>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
    switch (action.type) {
        case 'RESTORE_TOKEN':
            return {
                ...state,
                token: action.token,
                user: action.user,
                isLoading: false,
            };
        case 'SIGN_IN':
            return {
                ...state,
                token: action.token,
                user: action.user,
            };
        case 'SIGN_OUT':
            return {
                ...state,
                token: null,
                user: null,
            };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(authReducer, {
        isLoading: true,
        token: null,
        user: null,
    });

    useEffect(() => {
        const bootstrapAsync = async () => {
            let token = null;
            let user = null;
            
            // Resilience: Add a timeout to prevent locking the app if AsyncStorage hangs
            const timeoutPromise = new Promise(resolve => setTimeout(() => resolve('TIMEOUT'), 3000));
            
            try {
                const result = await Promise.race([
                    (async () => {
                        const t = await getItemAsyncStorage<string>('accessToken');
                        const u = await getItemAsyncStorage<any>('user');
                        return { t, u };
                    })(),
                    timeoutPromise
                ]);

                if (result !== 'TIMEOUT') {
                    const { t, u } = result as { t: string | null, u: any };
                    token = t;
                    user = u;
                } else {
                    console.warn('AuthProvider: AsyncStorage restoration timed out.');
                }
            } catch (e) {
                console.error('AuthProvider: Restoring token failed', e);
            } finally {
                dispatch({ type: 'RESTORE_TOKEN', token, user });
            }
        };

        bootstrapAsync();
    }, []);

    const authContext = {
        ...state,
        signIn: async (token: string, user: any) => {
            await setItemAsyncStorage('accessToken', token);
            await setItemAsyncStorage('user', user);
            dispatch({ type: 'SIGN_IN', token, user });
        },
        signOut: async () => {
            await removeItemAsyncStorage('accessToken');
            await removeItemAsyncStorage('user');
            dispatch({ type: 'SIGN_OUT' });
        },
    };

    return (
        <AuthContext.Provider value={authContext}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
