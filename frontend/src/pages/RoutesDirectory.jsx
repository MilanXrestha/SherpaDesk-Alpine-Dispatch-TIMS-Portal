import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';
import { Mountain, Compass, Calendar, ArrowRight, ShieldCheck, Filter, Search } from 'lucide-react';

const RoutesDirectory = ({ onSelectRouteForBooking }) => {
    const { t } = useLanguage();
    const [routes, setRoutes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterDifficulty, setFilterDifficulty] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchRoutes = async () => {
            try {
                const res = await axios.get('http://localhost:8000/api/routes/');
                setRoutes(res.data);
            } catch (err) {
                console.error("Failed to load routes:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchRoutes();
    }, []);

    function floatVal(val) {
        return parseFloat(val) || 0;
    }

    const filteredRoutes = routes.filter(r => {
        const matchesDiff = filterDifficulty === 'All' || r.difficulty.toLowerCase().includes(filterDifficulty.toLowerCase());
        const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.highlights.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesDiff && matchesSearch;
    });

    const fallbackRoutePhoto = "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80";

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fadeIn">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-[11px] font-mono font-bold uppercase tracking-widest shadow-md">
                    <Compass className="w-3.5 h-3.5 text-amber-400 dark:text-amber-600" />
                    <span>Himalayan Trail Directory</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
                    {t('routes_title')}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                    {t('routes_subtitle')}
                </p>
            </div>

            {/* Search & Filter Controls */}
            <div className="glass-panel p-4 sm:p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-200/70 dark:border-slate-800">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search routes by name or highlights..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none transition-all font-medium"
                    />
                </div>

                <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                    <Filter className="w-4 h-4 text-slate-400 flex-shrink-0 mr-1" />
                    {['All', 'Moderate', 'Challenging', 'Extreme'].map(diff => (
                        <button
                            key={diff}
                            onClick={() => setFilterDifficulty(diff)}
                            className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                                filterDifficulty === diff
                                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                            }`}
                        >
                            {diff}
                        </button>
                    ))}
                </div>
            </div>

            {/* Routes List */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-96 rounded-3xl bg-slate-200 dark:bg-slate-800" />
                    ))}
                </div>
            ) : filteredRoutes.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-[#111827] rounded-3xl border border-dashed border-slate-300 dark:border-slate-800">
                    <Mountain className="w-12 h-12 mx-auto text-slate-400 mb-3" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">No matching trekking routes found</h3>
                    <p className="text-xs text-slate-500 mt-1">Try adjusting your difficulty filter or search terms.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {filteredRoutes.map(route => (
                        <div 
                            key={route.id}
                            className="glass-card overflow-hidden group flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-900">
                                <img 
                                    src={route.cover_image_url || fallbackRoutePhoto}
                                    alt={route.name}
                                    onError={(e) => { e.target.src = fallbackRoutePhoto; }}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                                
                                <div className="absolute top-4 left-4 flex items-center space-x-2">
                                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
                                        {route.difficulty}
                                    </span>
                                </div>

                                <div className="absolute bottom-4 left-4 right-4 text-white">
                                    <h3 className="text-2xl font-extrabold tracking-tight leading-snug font-display drop-shadow-md">
                                        {route.name}
                                    </h3>
                                    <div className="flex items-center space-x-4 text-xs text-slate-300 mt-1.5 font-mono">
                                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-amber-400" /> {route.duration_days} Days</span>
                                        <span className="flex items-center gap-1"><Mountain className="w-3.5 h-3.5 text-amber-400" /> {route.max_altitude_meters}m Max Elevation</span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 space-y-6 flex-1 flex flex-col justify-between">
                                <div className="space-y-4">
                                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                        {route.description}
                                    </p>

                                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800/80 space-y-1">
                                        <span className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider block">Key Highlights</span>
                                        <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                                            {route.highlights}
                                        </p>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                                    <div>
                                        <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block">Package Price</span>
                                        <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                                            ${floatVal(route.price_usd).toLocaleString()} <span className="text-xs font-normal text-slate-500 font-sans">USD</span>
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => onSelectRouteForBooking(route)}
                                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center space-x-2 active:scale-95"
                                    >
                                        <ShieldCheck className="w-4 h-4 text-amber-400 dark:text-amber-500" />
                                        <span>{t('route_book')}</span>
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

export default RoutesDirectory;
