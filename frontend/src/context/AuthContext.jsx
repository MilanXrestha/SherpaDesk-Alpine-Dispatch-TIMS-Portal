import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('sherpa_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            // Default logged in as an Agency Administrator / Trekking Dispatcher for immediate demo interactivity!
            const defaultUser = {
                name: "Ang Dorje Sherpa",
                email: "dispatch@everestai.nepal",
                role: "Agency Admin / TIMS Officer",
                agency_name: "Himalayan Summit Expeditions Pvt. Ltd."
            };
            setUser(defaultUser);
            localStorage.setItem('sherpa_user', JSON.stringify(defaultUser));
        }

        const isDark = localStorage.getItem('sherpa_theme') === 'dark';
        setDarkMode(isDark);
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    const toggleDarkMode = () => {
        setDarkMode(prev => {
            const next = !prev;
            if (next) {
                document.documentElement.classList.add('dark');
                localStorage.setItem('sherpa_theme', 'dark');
            } else {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('sherpa_theme', 'light');
            }
            return next;
        });
    };

    const login = (roleOrUserData = "Climber") => {
        let newUser;
        if (typeof roleOrUserData === 'string') {
            const role = roleOrUserData;
            newUser = {
                name: role === "Admin" ? "Ang Dorje Sherpa" : "Alex Honnold",
                email: role === "Admin" ? "dispatch@everestai.nepal" : "alex@freesolo.adventure",
                role: role === "Admin" ? "Agency Admin / TIMS Officer" : "International Climber",
                agency_name: role === "Admin" ? "Himalayan Summit Expeditions Pvt. Ltd." : "Standalone Adventurer"
            };
        } else {
            newUser = {
                name: roleOrUserData.name || "Himalayan Adventurer",
                email: roleOrUserData.email || "climber@himalaya.org",
                role: roleOrUserData.role || "International Climber",
                agency_name: roleOrUserData.role?.includes("Admin") ? "Himalayan Summit Expeditions Pvt. Ltd." : "Standalone Adventurer",
                passport: roleOrUserData.passport || "EPX-8848-NPL",
                nationality: roleOrUserData.nationality || "United States"
            };
        }
        setUser(newUser);
        localStorage.setItem('sherpa_user', JSON.stringify(newUser));
    };

    const signup = (userData) => {
        const newUser = {
            name: userData.name || "New Mountaineer",
            email: userData.email || "mountaineer@adventure.org",
            role: userData.role || "International Climber",
            agency_name: userData.role?.includes("Admin") ? "Himalayan Summit Expeditions Pvt. Ltd." : "Standalone Adventurer",
            passport: userData.passport || "NPL-2026-X",
            nationality: userData.nationality || "United Kingdom"
        };
        setUser(newUser);
        localStorage.setItem('sherpa_user', JSON.stringify(newUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('sherpa_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, darkMode, toggleDarkMode }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
