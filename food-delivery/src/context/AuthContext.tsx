import {
    useCallback,
    createContext,
    useContext,
    useMemo,
    useState,
    type FC,
    type PropsWithChildren,
} from 'react';
import { login as loginRequest } from '../services/authService';
import type {
    AuthUser,
    LoginRequest,
} from '../models/User';

const STORAGE_KEY = 'food-delivery-auth';

interface StoredAuth {
    token: string;
    user: AuthUser | null;
}

interface AuthContextValue extends StoredAuth {
    login: (request: LoginRequest) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const isAuthUser = (value: unknown): value is AuthUser => {
    if (!value || typeof value !== 'object') {
        return false;
    }

    const user = value as Record<string, unknown>;
    return (
        typeof user.id === 'number'
        && typeof user.firstName === 'string'
        && typeof user.surname === 'string'
        && typeof user.address === 'string'
        && typeof user.phoneNumber === 'string'
        && typeof user.username === 'string'
    );
};

const loadStoredAuth = (): StoredAuth => {
    const storedAuth = window.localStorage.getItem(STORAGE_KEY);
    if (!storedAuth) {
        return { token: '', user: null };
    }

    try {
        const parsedAuth: unknown = JSON.parse(storedAuth);
        const authRecord = parsedAuth as Record<string, unknown>;
        if (
            parsedAuth
            && typeof parsedAuth === 'object'
            && typeof authRecord.token === 'string'
            && isAuthUser(authRecord.user)
        ) {
            return {
                token: authRecord.token,
                user: authRecord.user,
            };
        }
    } catch (error) {
        if (!(error instanceof SyntaxError)) {
            throw error;
        }
    }

    window.localStorage.removeItem(STORAGE_KEY);
    return { token: '', user: null };
};

export const AuthProvider: FC<PropsWithChildren> = ({ children }) => {
    const [auth, setAuth] = useState<StoredAuth>(loadStoredAuth);

    const login = useCallback(async (request: LoginRequest): Promise<void> => {
        const response = await loginRequest(request);
        const nextAuth = {
            token: response.token,
            user: response.user,
        };

        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextAuth));
        setAuth(nextAuth);
    }, []);

    const logout = useCallback((): void => {
        window.localStorage.removeItem(STORAGE_KEY);
        setAuth({ token: '', user: null });
    }, []);

    const value = useMemo(
        () => ({
            ...auth,
            login,
            logout,
        }),
        [auth, login, logout],
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextValue => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider.');
    }

    return context;
};
