import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Mountain, Mail, Lock, User, ShieldCheck, Compass, X, ArrowRight, CheckCircle2, Sparkles, KeyRound } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, initialTab = 'signin' }) => {
    const { t } = useLanguage();
    const { login, signup } = useAuth();
    const [activeTab, setActiveTab] = useState(initialTab);
    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');

    // Sign In form state
    const [signInEmail, setSignInEmail] = useState('');
    const [signInPassword, setSignInPassword] = useState('');

    // Sign Up form state
    const [signUpName, setSignUpName] = useState('');
    const [signUpEmail, setSignUpEmail] = useState('');
    const [signUpPassword, setSignUpPassword] = useState('');
    const [signUpRole, setSignUpRole] = useState('Climber');

    if (!isOpen) return null;

    const handleDemoAutofill = (roleType) => {
        if (roleType === 'Admin') {
            setSignInEmail('dispatch@everestai.nepal');
            setSignInPassword('tims-admin-2026');
            login('Admin');
        } else {
            setSignInEmail('alex@freesolo.adventure');
            setSignInPassword('el-capitan-8848');
            login('Climber');
        }
        setSuccessMsg(`Welcome, ${roleType === 'Admin' ? 'Ang Dorje Sherpa (Agency Admin)' : 'Alex Honnold (Climber)'}!`);
        setTimeout(() => {
            setSuccessMsg('');
            onClose();
        }, 1200);
    };

    const handleSignInSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            const isAdmin = signInEmail.includes('admin') || signInEmail.includes('dispatch');
            login({
                name: isAdmin ? "Ang Dorje Sherpa" : (signInEmail.split('@')[0].toUpperCase() || "Himalayan Climber"),
                email: signInEmail || "climber@himalaya.org",
                role: isAdmin ? "Agency Admin / TIMS Officer" : "International Climber"
            });
            setSuccessMsg('Successfully logged into SherpaDesk!');
            setTimeout(() => {
                setSuccessMsg('');
                onClose();
            }, 1000);
        }, 600);
    };

    const handleSignUpSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            signup({
                name: signUpName || "New Mountaineer",
                email: signUpEmail || "climber@adventure.org",
                role: signUpRole === 'Admin' ? "Agency Admin / TIMS Officer" : "International Climber"
            });
            setSuccessMsg('Account created! Official TIMS Profile initialized.');
            setTimeout(() => {
                setSuccessMsg('');
                onClose();
            }, 1200);
        }, 600);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
            <div className="relative w-full max-w-md glass-panel rounded-3xl border border-slate-200/80 dark:border-slate-800/90 shadow-2xl overflow-hidden text-slate-900 dark:text-white transition-all">
                
                {/* Header Banner */}
                <div className="relative px-6 pt-6 pb-5 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white border-b border-slate-800">
                    <button 
                        onClick={onClose}
                        className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white transition-all"
                    >
                        <X className="w-5 h-5" />
                    </button>
                    <div className="flex items-center space-x-3">
                        <div className="w-11 h-11 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/20">
                            <Mountain className="w-6 h-6 stroke-[2.5]" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold font-display tracking-tight text-white flex items-center gap-2">
                                {t('auth_modal_title')}
                                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                            </h3>
                            <p className="text-xs text-slate-400 font-medium">Official IFMGA & TIMS Permit Gateway</p>
                        </div>
                    </div>

                    {/* Tab Navigation */}
                    <div className="grid grid-cols-2 gap-1 mt-5 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
                        <button
                            onClick={() => setActiveTab('signin')}
                            className={`py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 ${
                                activeTab === 'signin'
                                    ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                            }`}
                        >
                            <KeyRound className="w-3.5 h-3.5" />
                            <span>{t('auth_tab_signin')}</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('signup')}
                            className={`py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 ${
                                activeTab === 'signup'
                                    ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                            }`}
                        >
                            <User className="w-3.5 h-3.5" />
                            <span>{t('auth_tab_signup')}</span>
                        </button>
                    </div>
                </div>

                {/* Success Message Banner */}
                {successMsg && (
                    <div className="m-6 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center space-x-3 animate-bounce">
                        <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-500" />
                        <span className="text-sm font-bold">{successMsg}</span>
                    </div>
                )}

                {/* Form Content */}
                <div className="p-6 space-y-6">
                    {activeTab === 'signin' ? (
                        <form onSubmit={handleSignInSubmit} className="space-y-4">
                            {/* Quick Demo Autofill Pill Box */}
                            <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
                                <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                                    {t('auth_demo_fill')}
                                </span>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => handleDemoAutofill('Admin')}
                                        className="py-2 px-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 dark:hover:bg-amber-500 dark:hover:text-slate-950 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-left transition-all flex items-center space-x-1.5 shadow-sm group"
                                    >
                                        <ShieldCheck className="w-4 h-4 text-amber-500 group-hover:text-slate-950 shrink-0" />
                                        <span className="truncate">Agency Admin</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDemoAutofill('Climber')}
                                        className="py-2 px-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 dark:hover:bg-amber-500 dark:hover:text-slate-950 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-left transition-all flex items-center space-x-1.5 shadow-sm group"
                                    >
                                        <Compass className="w-4 h-4 text-emerald-500 group-hover:text-slate-950 shrink-0" />
                                        <span className="truncate">Climber (Demo)</span>
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    {t('auth_email')}
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                                    <input
                                        type="email"
                                        required
                                        value={signInEmail}
                                        onChange={(e) => setSignInEmail(e.target.value)}
                                        placeholder="climber@himalaya.org"
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    {t('auth_pass')}
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                                    <input
                                        type="password"
                                        required
                                        value={signInPassword}
                                        onChange={(e) => setSignInPassword(e.target.value)}
                                        placeholder="••••••••••••"
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-extrabold shadow-lg shadow-amber-500/20 hover:shadow-xl transition-all active:scale-95 flex items-center justify-center space-x-2"
                            >
                                {loading ? (
                                    <span className="animate-spin text-lg">⚡</span>
                                ) : (
                                    <>
                                        <span>{t('auth_btn_signin')}</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleSignUpSubmit} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    {t('auth_name')}
                                </label>
                                <div className="relative">
                                    <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        required
                                        value={signUpName}
                                        onChange={(e) => setSignUpName(e.target.value)}
                                        placeholder="Tenzing Norgay"
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    {t('auth_email')}
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                                    <input
                                        type="email"
                                        required
                                        value={signUpEmail}
                                        onChange={(e) => setSignUpEmail(e.target.value)}
                                        placeholder="tenzing@himalayas.np"
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    {t('auth_pass')}
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                                    <input
                                        type="password"
                                        required
                                        value={signUpPassword}
                                        onChange={(e) => setSignUpPassword(e.target.value)}
                                        placeholder="Create a strong password..."
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Role Selection */}
                            <div className="space-y-2 pt-1">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    {t('auth_role')}
                                </label>
                                <div className="grid grid-cols-2 gap-2.5">
                                    <button
                                        type="button"
                                        onClick={() => setSignUpRole('Climber')}
                                        className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                                            signUpRole === 'Climber'
                                                ? 'border-amber-500 bg-amber-500/10 dark:bg-amber-500/15 ring-1 ring-amber-500 text-slate-900 dark:text-white font-bold'
                                                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                                        }`}
                                    >
                                        <Compass className={`w-5 h-5 mb-2 ${signUpRole === 'Climber' ? 'text-amber-500' : 'text-slate-400'}`} />
                                        <div>
                                            <div className="text-xs font-bold">Climber</div>
                                            <div className="text-[10px] opacity-75">Expedition & Trekking</div>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setSignUpRole('Admin')}
                                        className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                                            signUpRole === 'Admin'
                                                ? 'border-amber-500 bg-amber-500/10 dark:bg-amber-500/15 ring-1 ring-amber-500 text-slate-900 dark:text-white font-bold'
                                                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                                        }`}
                                    >
                                        <ShieldCheck className={`w-5 h-5 mb-2 ${signUpRole === 'Admin' ? 'text-amber-500' : 'text-slate-400'}`} />
                                        <div>
                                            <div className="text-xs font-bold">Agency Admin</div>
                                            <div className="text-[10px] opacity-75">TIMS Permit Dispatcher</div>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 mt-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-extrabold shadow-lg shadow-amber-500/20 hover:shadow-xl transition-all active:scale-95 flex items-center justify-center space-x-2"
                            >
                                {loading ? (
                                    <span className="animate-spin text-lg">⚡</span>
                                ) : (
                                    <>
                                        <span>{t('auth_btn_signup')}</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </div>

                {/* Footer Security Note */}
                <div className="px-6 py-4 bg-slate-100 dark:bg-slate-900/80 border-t border-slate-200/60 dark:border-slate-800/80 text-center">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                        🔒 Encrypted Ministry of Tourism TLS 1.3 verification protocol.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default AuthModal;
