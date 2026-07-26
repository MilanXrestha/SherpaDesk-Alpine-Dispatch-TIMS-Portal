import React, { useState, useEffect } from 'react';
import axios from 'axios';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';
import { X, ShieldCheck, Mountain, UserCheck, Calendar, CreditCard, Sparkles, AlertCircle } from 'lucide-react';

const BookingModal = ({ isOpen, onClose, routes = [], guides = [], preSelectedRoute = null, onBookingSuccess }) => {
    const { t } = useLanguage();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        climber_name: '',
        climber_email: '',
        climber_passport: '',
        nationality: 'United States',
        route: '',
        guide: '',
        start_date: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0], // Default 2 weeks in future
        payment_method: 'Stripe'
    });

    useEffect(() => {
        if (preSelectedRoute) {
            setFormData(prev => ({ ...prev, route: preSelectedRoute.id }));
        } else if (routes.length > 0 && !formData.route) {
            setFormData(prev => ({ ...prev, route: routes[0].id }));
        }
        if (guides.length > 0 && !formData.guide) {
            setFormData(prev => ({ ...prev, guide: guides[0].id }));
        }
    }, [preSelectedRoute, routes, guides]);

    if (!isOpen) return null;

    const selectedRouteObj = routes.find(r => String(r.id) === String(formData.route));
    const selectedGuideObj = guides.find(g => String(g.id) === String(formData.guide));

    const calculateTotal = () => {
        let routeFee = selectedRouteObj ? floatVal(selectedRouteObj.price_usd) : 1000;
        let days = selectedRouteObj ? selectedRouteObj.duration_days : 14;
        let guideFee = selectedGuideObj ? floatVal(selectedGuideObj.daily_rate_usd) * days : 45 * days;
        let timsFee = 35.00;
        return (routeFee + guideFee + timsFee).toFixed(2);
    };

    function floatVal(val) {
        return parseFloat(val) || 0;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (!formData.climber_name || !formData.climber_email || !formData.climber_passport) {
            setError('Please complete all mandatory climber identification fields.');
            setLoading(false);
            return;
        }

        try {
            const payload = {
                climber_name: formData.climber_name,
                climber_email: formData.climber_email,
                climber_passport: formData.climber_passport,
                nationality: formData.nationality,
                route: parseInt(formData.route),
                guide: formData.guide ? parseInt(formData.guide) : null,
                start_date: formData.start_date,
                status: 'Confirmed',
                total_price_usd: calculateTotal(),
                payment_status: 'Paid',
                payment_method: formData.payment_method
            };

            const res = await axios.post('http://localhost:8000/api/bookings/', payload);
            
            // Fire celebratory confetti fireworks!
            confetti({
                particleCount: 120,
                spread: 70,
                origin: { y: 0.6 }
            });

            if (onBookingSuccess) {
                onBookingSuccess(res.data);
            }
            onClose();
        } catch (err) {
            console.error('Booking Error:', err);
            setError(err.response?.data?.detail || 'Failed to generate digital permit. Ensure API server is running on port 8000.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-2xl bg-white dark:bg-[#111827] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col">
                
                {/* Header Banner */}
                <div className="bg-slate-950 p-6 sm:p-8 text-white relative border-b border-slate-800">
                    <button 
                        onClick={onClose}
                        className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="flex items-center space-x-2 text-amber-400 font-mono text-[11px] font-bold uppercase tracking-widest mb-2">
                        <ShieldCheck className="w-4 h-4 text-amber-500" />
                        <span>Ministry of Tourism TIMS Checkpoint</span>
                    </div>
                    <h3 className="text-2xl font-extrabold tracking-tight font-display">
                        {t('modal_title')}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl font-normal">
                        {t('modal_desc')}
                    </p>
                </div>

                {/* Form Content */}
                <form onSubmit={handleSubmit} className="p-6 sm:p-8 overflow-y-auto space-y-6">
                    
                    {error && (
                        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-300 text-xs flex items-center space-x-2">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Section 1: Climber Identity */}
                    <div className="space-y-4">
                        <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                            <UserCheck className="w-4 h-4 text-amber-500" />
                            <span>1. Climber Passport & Identification</span>
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    {t('label_name')} *
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g., Alex Honnold"
                                    value={formData.climber_name}
                                    onChange={(e) => setFormData({...formData, climber_name: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none transition-all font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    {t('label_email')} *
                                </label>
                                <input
                                    type="email"
                                    required
                                    placeholder="alex@freesolo.adventure"
                                    value={formData.climber_email}
                                    onChange={(e) => setFormData({...formData, climber_email: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none transition-all font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    {t('label_passport')} *
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g., USA-90210-EPX"
                                    value={formData.climber_passport}
                                    onChange={(e) => setFormData({...formData, climber_passport: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 font-mono text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none transition-all font-bold uppercase"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    {t('label_nationality')} *
                                </label>
                                <select
                                    value={formData.nationality}
                                    onChange={(e) => setFormData({...formData, nationality: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none transition-all font-medium"
                                >
                                    <option value="United States">United States (USA)</option>
                                    <option value="United Kingdom">United Kingdom (GBR)</option>
                                    <option value="Australia">Australia (AUS)</option>
                                    <option value="Germany">Germany (DEU)</option>
                                    <option value="Japan">Japan (JPN)</option>
                                    <option value="Nepal">Nepal (NPL)</option>
                                    <option value="Canada">Canada (CAN)</option>
                                    <option value="France">France (FRA)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Trekking Route & Sherpa Selection */}
                    <div className="space-y-4 pt-2">
                        <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                            <Mountain className="w-4 h-4 text-amber-500" />
                            <span>2. Expedition Route & Guide Dispatch</span>
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    {t('label_route')} *
                                </label>
                                <select
                                    required
                                    value={formData.route}
                                    onChange={(e) => setFormData({...formData, route: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none transition-all font-semibold"
                                >
                                    {routes.map(r => (
                                        <option key={r.id} value={r.id}>
                                            {r.name} (${floatVal(r.price_usd).toLocaleString()})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    {t('label_guide')} *
                                </label>
                                <select
                                    value={formData.guide}
                                    onChange={(e) => setFormData({...formData, guide: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none transition-all font-semibold"
                                >
                                    {guides.map(g => (
                                        <option key={g.id} value={g.id}>
                                            {g.full_name} (${floatVal(g.daily_rate_usd).toLocaleString()}/day)
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    {t('label_date')} *
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={formData.start_date}
                                    onChange={(e) => setFormData({...formData, start_date: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none transition-all font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                                    {t('label_payment')} *
                                </label>
                                <select
                                    value={formData.payment_method}
                                    onChange={(e) => setFormData({...formData, payment_method: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none transition-all font-bold text-emerald-600 dark:text-emerald-400"
                                >
                                    <option value="Stripe">Stripe (International Visa/Mastercard)</option>
                                    <option value="eSewa">eSewa Nepal Digital Wallet</option>
                                    <option value="Khalti">Khalti Digital Wallet</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Price & Summary Box */}
                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-xs space-y-1 text-center sm:text-left">
                            <span className="font-bold text-slate-800 dark:text-slate-200 block font-display">Expedition Cost Breakdown</span>
                            <p className="text-slate-500 dark:text-slate-400 font-mono">
                                Route Fee (${selectedRouteObj ? floatVal(selectedRouteObj.price_usd):0}) + Sherpa Guide + Gov TIMS Levy ($35)
                            </p>
                        </div>
                        <div className="text-center sm:text-right flex-shrink-0">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">Total Payable</span>
                            <span className="text-3xl font-black text-slate-900 dark:text-white font-mono">
                                ${calculateTotal()} <span className="text-xs font-sans font-normal text-slate-500">USD</span>
                            </span>
                        </div>
                    </div>

                    {/* Submit Actions */}
                    <div className="flex items-center justify-end space-x-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-semibold transition-all"
                        >
                            {t('btn_cancel')}
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/15 hover:shadow-xl transition-all disabled:opacity-50 flex items-center space-x-2 active:scale-95"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    <Sparkles className="w-4 h-4 text-slate-950" />
                                    <span>{t('btn_confirm')}</span>
                                </>
                            )}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default BookingModal;
