import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { FileText, FileDown, Receipt, ShieldCheck, UserCheck, Mountain, Calendar, CreditCard, Trash2, RefreshCw, AlertCircle, CheckCircle, Search, ExternalLink } from 'lucide-react';

const ClimberDashboard = ({ onOpenBookingModal }) => {
    const { t } = useLanguage();
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [notification, setNotification] = useState('');

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:8000/api/bookings/');
            setBookings(res.data);
        } catch (err) {
            console.error("Failed to load bookings:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    function floatVal(val) {
        return parseFloat(val) || 0;
    }

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Are you sure you want to cancel the expedition reservation for ${name}? This will revoke their official TIMS permit card.`)) {
            return;
        }
        try {
            await axios.delete(`http://localhost:8000/api/bookings/${id}/`);
            setBookings(prev => prev.filter(b => b.id !== id));
            setNotification(`Successfully revoked TIMS permit and canceled booking for ${name}.`);
            setTimeout(() => setNotification(''), 5000);
        } catch (err) {
            console.error("Failed to delete booking:", err);
            alert("Error deleting booking. Make sure backend is running.");
        }
    };

    const handleDownloadPermit = (bookingId) => {
        window.open(`http://localhost:8000/api/bookings/${bookingId}/download_permit/`, '_blank');
    };

    const handleDownloadInvoice = (bookingId) => {
        window.open(`http://localhost:8000/api/bookings/${bookingId}/download_invoice/`, '_blank');
    };

    const filteredBookings = bookings.filter(b => {
        const matchesSearch = b.climber_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              b.climber_passport.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              (b.tims_permit && b.tims_permit.permit_number.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesStatus = statusFilter === 'All' || b.status.toLowerCase() === statusFilter.toLowerCase();
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fadeIn">
            
            {/* Header & Stats Banner */}
            <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-slate-200/70 dark:border-slate-800 space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-500 font-mono text-[11px] font-bold uppercase tracking-widest mb-1.5">
                            <ShieldCheck className="w-4 h-4" />
                            <span>MINISTRY OF TOURISM TIMS CHECKPOINT PORTAL</span>
                        </div>
                        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
                            {t('dash_title')}
                        </h1>
                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1 max-w-2xl font-normal">
                            {t('dash_subtitle')}
                        </p>
                    </div>

                    <div className="flex items-center space-x-3 flex-shrink-0">
                        <button
                            onClick={fetchBookings}
                            className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all shadow-sm"
                            title="Refresh Bookings"
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                        </button>
                        <button
                            onClick={onOpenBookingModal}
                            className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-sm shadow-md transition-all flex items-center space-x-2 active:scale-95"
                        >
                            <span>+ {t('nav_book_now')}</span>
                        </button>
                    </div>
                </div>

                {/* Quick Telemetry KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200/60 dark:border-slate-800">
                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                        <div>
                            <span className="text-[11px] font-mono uppercase font-bold text-slate-400 block tracking-wider">Total Expeditions</span>
                            <span className="text-3xl font-black text-slate-900 dark:text-white font-mono mt-1 block">{bookings.length}</span>
                        </div>
                        <Mountain className="w-8 h-8 text-slate-400 dark:text-slate-600 stroke-[1.5]" />
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                        <div>
                            <span className="text-[11px] font-mono uppercase font-bold text-slate-400 block tracking-wider">Active TIMS Permits</span>
                            <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono mt-1 block">
                                {bookings.filter(b => b.tims_permit).length}
                            </span>
                        </div>
                        <ShieldCheck className="w-8 h-8 text-emerald-500/80 stroke-[1.5]" />
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                        <div>
                            <span className="text-[11px] font-mono uppercase font-bold text-slate-400 block tracking-wider">Verified Revenue</span>
                            <span className="text-3xl font-black text-amber-500 dark:text-amber-400 font-mono mt-1 block">
                                ${bookings.reduce((acc, curr) => acc + floatVal(curr.total_price_usd), 0).toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 0})} <span className="text-xs font-normal text-slate-500 font-sans">USD</span>
                            </span>
                        </div>
                        <Receipt className="w-8 h-8 text-amber-500/80 stroke-[1.5]" />
                    </div>
                </div>
            </div>

            {notification && (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-sm font-medium flex items-center space-x-2 animate-bounce shadow-sm">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{notification}</span>
                </div>
            )}

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by climber name, passport, or TIMS #..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none shadow-sm transition-all font-medium"
                    />
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                    {['All', 'Confirmed', 'Pending'].map(st => (
                        <button
                            key={st}
                            onClick={() => setStatusFilter(st)}
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                                statusFilter === st
                                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                            }`}
                        >
                            {st}
                        </button>
                    ))}
                </div>
            </div>

            {/* Bookings Table / List */}
            {loading ? (
                <div className="space-y-4 animate-pulse">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-40 rounded-3xl bg-slate-200 dark:bg-slate-800" />
                    ))}
                </div>
            ) : filteredBookings.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-[#111827] rounded-3xl border border-dashed border-slate-300 dark:border-slate-800">
                    <FileText className="w-12 h-12 mx-auto text-slate-400 mb-3" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">No expedition reservations found</h3>
                    <p className="text-xs text-slate-500 mt-1">Book a new expedition above to generate official digital TIMS permit cards.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {filteredBookings.map(booking => (
                        <div 
                            key={booking.id}
                            className="glass-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-slate-200/70 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 transition-all duration-300"
                        >
                            
                            {/* Left Column: Climber & Route Info */}
                            <div className="space-y-3 lg:w-1/3">
                                <div className="flex items-center space-x-2">
                                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300/60">
                                        {booking.status}
                                    </span>
                                    <span className="text-xs text-slate-400 font-mono">
                                        {booking.payment_method} Wallet
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 font-display">
                                        <UserCheck className="w-5 h-5 text-amber-500" />
                                        <span>{booking.climber_name}</span>
                                    </h3>
                                    <div className="flex items-center space-x-3 text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                                        <span>Passport: <strong className="text-slate-700 dark:text-slate-200">{booking.climber_passport}</strong></span>
                                        <span>•</span>
                                        <span>{booking.nationality}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Middle Column: Route & Guide */}
                            <div className="space-y-2.5 lg:w-1/3 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 pt-4 lg:pt-0 lg:pl-8">
                                <div className="flex items-start space-x-2.5">
                                    <Mountain className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <span className="text-sm font-bold text-slate-900 dark:text-white block font-display">
                                            {booking.route ? booking.route.name : 'Custom Expedition'}
                                        </span>
                                        <span className="text-xs text-slate-500 font-mono block mt-0.5">
                                            Start: {booking.start_date} | {booking.route ? `${booking.route.duration_days} Days` : ''}
                                        </span>
                                    </div>
                                </div>

                                {booking.guide && (
                                    <div className="flex items-center space-x-2.5 text-xs text-slate-600 dark:text-slate-400 pt-1">
                                        <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                                        <span>Guide: <strong className="text-slate-900 dark:text-white font-semibold">{booking.guide.full_name}</strong> ({booking.guide.license_number})</span>
                                    </div>
                                )}
                            </div>

                            {/* Right Column: TIMS Badge, Price & Official PDF Download Buttons */}
                            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center justify-between lg:justify-end gap-6 border-t lg:border-t-0 border-slate-200 dark:border-slate-800 pt-4 lg:pt-0">
                                
                                <div className="space-y-1 text-left sm:text-right">
                                    {booking.tims_permit && (
                                        <div className="inline-block px-3 py-1 rounded-lg bg-amber-500/15 dark:bg-amber-500/20 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs font-mono font-bold">
                                            {booking.tims_permit.permit_number}
                                        </div>
                                    )}
                                    <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                                        ${floatVal(booking.total_price_usd).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-xs font-normal text-slate-500 font-sans">USD</span>
                                    </div>
                                </div>

                                {/* PDF Download Action Buttons */}
                                <div className="flex items-center space-x-2.5 w-full sm:w-auto">
                                    <button
                                        onClick={() => handleDownloadPermit(booking.id)}
                                        className="flex-1 sm:flex-initial px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold shadow-md transition-all flex items-center justify-center space-x-1.5 active:scale-95"
                                        title="Download Government Verified Digital TIMS Card (PDF)"
                                    >
                                        <FileDown className="w-4 h-4 text-amber-400 dark:text-amber-600" />
                                        <span>TIMS Card PDF</span>
                                    </button>

                                    <button
                                        onClick={() => handleDownloadInvoice(booking.id)}
                                        className="flex-1 sm:flex-initial px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 transition-all flex items-center justify-center space-x-1.5 active:scale-95"
                                        title="Download Tax Invoice & Expense Breakdown (PDF)"
                                    >
                                        <Receipt className="w-4 h-4 text-slate-500" />
                                        <span>Invoice</span>
                                    </button>

                                    <button
                                        onClick={() => handleDelete(booking.id, booking.climber_name)}
                                        className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-rose-600 dark:text-rose-400 transition-colors"
                                        title="Cancel Reservation & Revoke Permit"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>

                            </div>

                        </div>
                    ))}
                </div>
            )}

        </div>
    );
};

export default ClimberDashboard;
