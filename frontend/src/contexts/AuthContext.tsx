// Node modules
import { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Custom components
import {
    attachAccessTokenHandler,
    attachForceLogoutHandler,
    getAccessTokenInAxios,
} from '../api/axiosAuth';
import { rememberSession } from '../services/rememberSession';

// Types
import type { UserData } from '../types/userTypes';

interface AuthContextType {
    accessToken: string | null;
    setAccessToken: (token: string | null) => void;
    forceLogout: () => void;
    authLoading: boolean;
    currentUserData: UserData | null;
    setCurrentUserData: (userData: UserData | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [authLoading, setAuthLoading] = useState(true);
    const [currentUserData, setCurrentUserData] = useState<UserData | null>(
        null,
    );
    const navigate = useNavigate();

    const forceLogout = () => {
        setAccessToken(null);
        navigate('/auth');
    };

    // Remember session
    useEffect(() => {
        const tryAutoLogin = async () => {
            try {
                const res = await rememberSession();
                if (res) {
                    setAccessToken(res.accessToken);
                }
            } catch (error) {
                alert('Please login again');
            } finally {
                setAuthLoading(false);
            }
        };
        tryAutoLogin();
    }, []);

    useEffect(() => {
        attachAccessTokenHandler(setAccessToken);
        attachForceLogoutHandler(forceLogout);
    }, []);

    useEffect(() => {
        getAccessTokenInAxios(accessToken);
    }, [accessToken]);

    return (
        <AuthContext.Provider
            value={{
                accessToken,
                setAccessToken,
                forceLogout,
                authLoading,
                currentUserData,
                setCurrentUserData,
            }}
        >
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
