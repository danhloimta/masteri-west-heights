import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/client';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
    const [settings, setSettings] = useState({
        site_name: 'Masteri West Heights Residences',
        hotline: '1900 1234',
        email: 'contact@Masteri West Heights.com',
        address: '123 Sky Tower, District 1, HCM City'
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get('/v1/portal'); // Portal index now includes settings
                if (response.data.settings) {
                    setSettings(prev => ({ ...prev, ...response.data.settings }));
                }
            } catch (error) {
                console.error('Failed to fetch global settings');
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    const refreshSettings = async () => {
        try {
            const response = await api.get('/v1/portal');
            if (response.data.settings) {
                setSettings(prev => ({ ...prev, ...response.data.settings }));
            }
        } catch (error) {
            console.error('Failed to refresh global settings');
        }
    };

    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <SettingsContext.Provider value={{ settings, loading, refreshSettings, theme, toggleTheme }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};
