import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../services/api';
import type { User, LoginCredentials, SignupCredentials, AuthResponse } from '../types/index';

interface AuthContextType {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    signup: (data: SignupCredentials) => Promise<void>;
    login: (data: LoginCredentials) => Promise<void>;
    logout: () => void;
    addToFavorites: (songId: string) => Promise<void>;
    removeFromFavorites: (songId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');
        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const signup = async (data: SignupCredentials) => {
        const response = await api.post<AuthResponse>('/auth/signup', data);
        const { token: newToken, ...userData } = response.data;
        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(userData));
        setToken(newToken);
        setUser(userData);
    };

    const login = async (data: LoginCredentials) => {
        const response = await api.post<AuthResponse>('/auth/login', data);
        const { token: newToken, ...userData } = response.data;
        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(userData));
        setToken(newToken);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
        window.location.href = '/login';
    };

    const addToFavorites = async (songId: string) => {
        await api.post(`/auth/favorites/${songId}`);
        const updatedUser = await api.get<User>('/auth/me');
        const userData = updatedUser.data;
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    const removeFromFavorites = async (songId: string) => {
        await api.delete(`/auth/favorites/${songId}`);
        const updatedUser = await api.get<User>('/auth/me');
        const userData = updatedUser.data;
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    return (
        <AuthContext.Provider value={{ user, token, isLoading, signup, login, logout, addToFavorites, removeFromFavorites }}>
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