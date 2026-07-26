import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Mountain, Compass, Users, FileText, Globe, Sun, Moon, LogIn, LogOut, ShieldCheck, Sparkles, User, ChevronDown, RefreshCw, CheckCircle2, UserPlus } from 'lucide-react';

const Navbar = ({ onOpenBookingModal, onOpenAuthModal }) => {
    const { language, toggleLanguage, t } = useLanguage();
    const { user, login, logout, darkMode, toggleDarkMode } = useAuth();
    const location = useLocation();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    const isActive = (path) => location.pathname === path;

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSwitchRole = (newRole) => {
        login(newRole);
        setDropdownOpen(false);
    };

    const handleSignOut = () => {
        logout();
        setDropdownOpen(false);
    };

    // Get initials for avatar badge
    const getInitials = (name) => {
        if (!name) return "U";
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-200/70 dark:border-slate-800/80 transition-colors duration-300">
            <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10">
                <div className="flex items-center justify-between h-16 sm:h-20 gap-2 xl:gap-4">
                    
                    {/* Brand Logo & Ministry Partner Tag */}
                    <div className="flex items-center space-x-3 shrink-0">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300 shrink-0">
                                <Mountain className="w-5 h-5 stroke-[2.2]" />
                            </div>
                            <div className="whitespace-nowrap">
                                <div className="flex items-center space-x-2.5">
                                    <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display">
                                        {t('nav_title')}
                                    </span>
                                    <span className="h-4 w-px bg-slate-300 dark:bg-slate-700 hidden sm:block"></span>
                                    <span className="hidden sm:flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-amber-600 dark:text-amber-400 uppercase font-sans">
                                        <ShieldCheck className="w-3 h-3 text-amber-500 shrink-0" /> IFMGA Certified
                                    </span>
                                </div>
                                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 -mt-0.5">
                                    {t('nav_subtitle')}
                                </p>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 shrink-0">
                        <Link
                            to="/routes"
                            className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-2 whitespace-nowrap shrink-0 ${
                                isActive('/routes')
                                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold shadow-sm'
                                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50'
                            }`}
                        >
                            <Compass className="w-4 h-4 opacity-75 shrink-0" />
                            <span>{t('nav_routes')}</span>
                        </Link>

                        <Link
                            to="/guides"
                            className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-2 whitespace-nowrap shrink-0 ${
                                isActive('/guides')
                                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold shadow-sm'
                                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50'
                            }`}
                        >
                            <Users className="w-4 h-4 opacity-75 shrink-0" />
                            <span>{t('nav_guides')}</span>
                        </Link>

                        <Link
                            to="/dashboard"
                            className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-2 whitespace-nowrap shrink-0 ${
                                isActive('/dashboard')
                                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold shadow-sm'
                                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50'
                            }`}
                        >
                            <FileText className="w-4 h-4 opacity-75 shrink-0" />
                            <span>{t('nav_dashboard')}</span>
                        </Link>
                    </nav>

                    {/* Actions & Controls */}
                    <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
                        
                        {/* Unified Utility Capsule (Language + Dark Mode) */}
                        <div className="flex items-center bg-slate-100 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/90 rounded-full p-1 shadow-inner shrink-0 whitespace-nowrap">
                            {/* Language Toggle */}
                            <button
                                onClick={toggleLanguage}
                                className="px-2.5 py-1 rounded-full text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 transition-all flex items-center space-x-1 whitespace-nowrap shrink-0"
                                title="Switch Language"
                            >
                                <Globe className="w-3 h-3 text-amber-500 shrink-0" />
                                <span className="whitespace-nowrap">{language === 'en' ? 'NEP 🇳🇵' : 'ENG 🇺🇸'}</span>
                            </button>
                            
                            <div className="w-px h-3.5 bg-slate-200 dark:bg-slate-700/80 mx-0.5 shrink-0"></div>
                            
                            {/* Dark Mode Toggle */}
                            <button
                                onClick={toggleDarkMode}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 transition-all shrink-0"
                                title="Toggle Theme"
                            >
                                {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" /> : <Moon className="w-3.5 h-3.5 text-slate-600 shrink-0" />}
                            </button>
                        </div>

                        {/* Book Expedition CTA Button */}
                        <button
                            onClick={onOpenBookingModal}
                            className="hidden sm:inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs sm:text-sm font-extrabold shadow-md shadow-amber-500/20 hover:shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5 transition-all duration-300 active:scale-95 border border-amber-300/40 whitespace-nowrap shrink-0"
                        >
                            <Sparkles className="w-3.5 h-3.5 animate-pulse shrink-0" />
                            <span>{t('nav_book_now')}</span>
                        </button>

                        {/* User Profile Chip or Login/Signup Buttons */}
                        {user ? (
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="pl-1.5 pr-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-900 dark:text-white transition-all flex items-center space-x-2.5 shadow-sm group hover:border-slate-300 dark:hover:border-slate-700 whitespace-nowrap"
                                >
                                    <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 to-amber-400 text-slate-950 font-extrabold text-xs flex items-center justify-center relative shadow-sm shrink-0">
                                        {getInitials(user.name)}
                                        <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" title="Online & Verified"></span>
                                    </div>
                                    <div className="hidden lg:flex items-center space-x-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                                        <span>{user.name}</span>
                                        <span className="text-slate-300 dark:text-slate-700 font-normal">•</span>
                                        <span className="text-[10px] text-amber-500 dark:text-amber-400 font-extrabold uppercase tracking-wider">
                                            {user.role?.includes('Admin') ? 'TIMS Officer' : 'Climber'}
                                        </span>
                                    </div>
                                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-transform duration-200 shrink-0 ${dropdownOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {/* Dropdown Menu */}
                                {dropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-64 rounded-2xl glass-panel bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-50 animate-fadeIn text-slate-900 dark:text-white">
                                        
                                        {/* User Info Header */}
                                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50 mb-2">
                                            <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-between">
                                                <span>{user.name}</span>
                                                <span className="w-2 h-2 rounded-full bg-emerald-500" title="Online"></span>
                                            </div>
                                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{user.email}</div>
                                            <span className="inline-block mt-1.5 px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-widest bg-amber-500/15 text-amber-600 dark:text-amber-400 rounded-md border border-amber-500/30">
                                                {user.role}
                                            </span>
                                        </div>

                                        {/* Quick Links */}
                                        <div className="space-y-1">
                                            <Link
                                                to="/dashboard"
                                                onClick={() => setDropdownOpen(false)}
                                                className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-2 transition-colors"
                                            >
                                                <FileText className="w-4 h-4 text-amber-500" />
                                                <span>My TIMS Permits & Invoices</span>
                                            </Link>

                                            {/* Role Switcher for Demo Purposes */}
                                            <div className="pt-2 pb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                                Switch Demo View
                                            </div>
                                            <button
                                                onClick={() => handleSwitchRole('Admin')}
                                                className={`w-full px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                                                    user.role?.includes('Admin')
                                                        ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold'
                                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                                }`}
                                            >
                                                <span className="flex items-center gap-1.5">
                                                    <ShieldCheck className="w-3.5 h-3.5" />
                                                    <span>Agency Admin</span>
                                                </span>
                                                {user.role?.includes('Admin') && <CheckCircle2 className="w-3.5 h-3.5" />}
                                            </button>
                                            <button
                                                onClick={() => handleSwitchRole('Climber')}
                                                className={`w-full px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                                                    !user.role?.includes('Admin')
                                                        ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold'
                                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                                }`}
                                            >
                                                <span className="flex items-center gap-1.5">
                                                    <Compass className="w-3.5 h-3.5" />
                                                    <span>Climber View</span>
                                                </span>
                                                {!user.role?.includes('Admin') && <CheckCircle2 className="w-3.5 h-3.5" />}
                                            </button>
                                        </div>

                                        <div className="h-px bg-slate-200 dark:bg-slate-800 my-2"></div>

                                        {/* Sign Out Action */}
                                        <button
                                            onClick={handleSignOut}
                                            className="w-full px-3 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center space-x-2 transition-colors"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            <span>{t('nav_logout')}</span>
                                        </button>

                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center space-x-1.5">
                                <button
                                    onClick={() => onOpenAuthModal('signin')}
                                    className="px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold transition-all flex items-center space-x-1.5 shadow-sm"
                                >
                                    <LogIn className="w-3.5 h-3.5 text-amber-500" />
                                    <span>{t('nav_signin')}</span>
                                </button>
                                <button
                                    onClick={() => onOpenAuthModal('signup')}
                                    className="px-3.5 py-1.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 text-xs font-bold transition-all flex items-center space-x-1.5 shadow-md"
                                >
                                    <UserPlus className="w-3.5 h-3.5" />
                                    <span className="hidden sm:inline">{t('nav_signup')}</span>
                                </button>
                            </div>
                        )}

                    </div>

                </div>
            </div>
        </header>
    );
};

export default Navbar;
