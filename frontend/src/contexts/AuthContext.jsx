import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (token && storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user", e);
            }
        }
        setLoading(false);
    }, []);

    const login = async (username, password) => {
        try {
            const response = await api.post('/auth/login', { username, password });
            const { token, roles, email, id, username: uName } = response.data;

            const userData = { id, username: uName, email, roles };
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(userData));
            setUser(userData);
            navigate('/');
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.message || 'Login failed' };
        }
    };

    const register = async (username, email, password) => {
        try {
            await api.post('/auth/register', { username, email, password });
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.message || 'Registration failed' };
        }
    };

    const loginWithToken = (token) => {
        localStorage.setItem('token', token);

        // Fetch user profile based on token. Since we don't have an endpoint that returns full details easily, 
        // we can use /users/profile to get info, but we need roles from jwt. 
        // To make it simple, let's just decode JWT or fetch profile.
        // Realistically backend should return user profile & roles. 
        // Here we'll decode token payload for simplicity or just fetch profile.
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));

            const decoded = JSON.parse(jsonPayload);
            const username = decoded.sub;

            // Let's assume standard USER role for OAuth login until fetched from backend
            const userData = { username, roles: ["ROLE_USER"] };

            localStorage.setItem('user', JSON.stringify(userData));
            setUser(userData);
            navigate('/');
        } catch (e) {
            console.error(e);
            logout();
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading, loginWithToken }}>
            {children}
        </AuthContext.Provider>
    );
};
