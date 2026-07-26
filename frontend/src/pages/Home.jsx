import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';
import { Mountain, Compass, Users, ShieldCheck, Sparkles, ArrowRight, Activity, Thermometer, Wind, CheckCircle2, Star, Award, MapPin, Calendar } from 'lucide-react';

const Home = ({ onOpenBookingModal, onSelectRouteForBooking }) => {
    const { t } = useLanguage();
    const [routes, setRoutes] = useState([]);
    const [guides, setGuides] = useState([]);
    const [loading, setLoading] = useState(true);

    // Quick search state
    const [selectedRouteId, setSelectedRouteId] = useState('');
    const [selectedGuideId, setSelectedGuideId] = useState('');

    useEffect(() => {
        const fetchHomeData = async () => {
            try {
                const [routesRes, guidesRes] = await Promise.all([
                    axios.get('http://localhost:8000/api/routes/'),
                    axios.get('http://localhost:8000/api/guides/')
                ]);
                setRoutes(routesRes.data);
                setGuides(guidesRes.data);
                if (routesRes.data.length > 0) setSelectedRouteId(routesRes.data[0].id);
                if (guidesRes.data.length > 0) setSelectedGuideId(guidesRes.data[0].id);
            } catch (err) {
                console.error("Error fetching home data:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchHomeData();
    }, []);

    const handleQuickBook = (e) => {
        e.preventDefault();
        const routeObj = routes.find(r => String(r.id) === String(selectedRouteId));
        if (onSelectRouteForBooking && routeObj) {
            onSelectRouteForBooking(routeObj);
        } else {
            onOpenBookingModal();
        }
    };

    function floatVal(val) {
        return parseFloat(val) || 0;
    }

    const fallbackGuidePhoto = "https://upload.wikimedia.org/wikipedia/commons/e/ee/Kami_Rita_Sherpa_Mt_Everest_Summit_May_2010.jpg";
    const fallbackRoutePhoto = "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80";

    return (
        <div className="space-y-16 sm:space-y-24 pb-20 animate-fadeIn">
            
            {/* Live High-Altitude Telemetry Ticker */}
            <div className="bg-[#0B0F19] border-b border-slate-800/80 text-white py-2.5 px-4 overflow-hidden shadow-sm">
                <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center space-x-2 text-amber-400 font-bold uppercase tracking-wider flex-shrink-0 mr-4">
                        <Activity className="w-3.5 h-3.5 animate-pulse text-amber-500" />
                        <span>{t('ticker_title')}:</span>
                    </div>
                    <div className="flex items-center space-x-8 overflow-x-auto whitespace-nowrap scrollbar-none py-0.5 text-slate-300">
                        <span className="flex items-center gap-1.5 border-r border-slate-800 pr-6">
                            <Thermometer className="w-3.5 h-3.5 text-sky-400" /> {t('ticker_ebc')}
                        </span>
                        <span className="flex items-center gap-1.5 border-r border-slate-800 pr-6">
                            <Wind className="w-3.5 h-3.5 text-slate-400" /> {t('ticker_annapurna')}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Mountain className="w-3.5 h-3.5 text-amber-400" /> {t('ticker_manaslu')}
                        </span>
                    </div>
                </div>
            </div>

            {/* Immersive Alpine Photography Hero Banner */}
            <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-2">
                <div 
                    className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-2xl text-white min-h-[580px] flex flex-col justify-between p-8 sm:p-14 lg:p-16 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2000&q=90')`
                    }}
                >
                    {/* Dark gradient overlay for pristine text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/70 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />

                    <div className="relative z-10 max-w-2xl space-y-6 pt-4">
                        <div className="flex items-center gap-3 text-amber-400 font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.25em]">
                            <span className="w-10 h-[2px] bg-amber-400 shadow-sm"></span>
                            <span className="flex items-center gap-2 text-white/90 drop-shadow font-semibold tracking-widest">
                                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 inline" />
                                {t('hero_tag')}
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white font-display">
                            {t('hero_title')}
                        </h1>

                        <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal max-w-xl">
                            {t('hero_desc')}
                        </p>

                        <div className="pt-2 flex flex-wrap items-center gap-4">
                            <button
                                onClick={onOpenBookingModal}
                                className="px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/20 hover:shadow-2xl transition-all flex items-center space-x-2 active:scale-95 group"
                            >
                                <span>{t('nav_book_now')}</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>

                            <a
                                href="/routes"
                                className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-sm backdrop-blur-md transition-all flex items-center space-x-2"
                            >
                                <Compass className="w-4 h-4 text-amber-400" />
                                <span>{t('hero_cta_explore')}</span>
                            </a>
                        </div>
                    </div>

                    {/* Quick Reservation Booking Bar Widget */}
                    <div className="mt-12 pt-6 relative z-10">
                        <form onSubmit={handleQuickBook} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end bg-slate-950/80 p-4 sm:p-6 rounded-2xl border border-white/15 backdrop-blur-xl shadow-2xl">
                            <div>
                                <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1">
                                    <Mountain className="w-3.5 h-3.5 text-amber-400" /> Select Trekking Route
                                </label>
                                <select
                                    value={selectedRouteId}
                                    onChange={(e) => setSelectedRouteId(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-amber-500 outline-none font-medium"
                                >
                                    {routes.map(r => (
                                        <option key={r.id} value={r.id}>{r.name} ({r.duration_days} Days)</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1">
                                    <Users className="w-3.5 h-3.5 text-amber-400" /> Assign Sherpa Guide
                                </label>
                                <select
                                    value={selectedGuideId}
                                    onChange={(e) => setSelectedGuideId(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-amber-500 outline-none font-medium"
                                >
                                    {guides.map(g => (
                                        <option key={g.id} value={g.id}>{g.full_name} (${floatVal(g.daily_rate_usd).toLocaleString()}/day)</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-sm shadow-lg transition-all flex items-center justify-center space-x-2 active:scale-95"
                                >
                                    <Sparkles className="w-4 h-4 text-amber-600" />
                                    <span>Instant TIMS Reservation</span>
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </section>

            {/* Trekking Routes Grid Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-6">
                    <div>
                        <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs font-bold uppercase tracking-wider mb-1">
                            <Compass className="w-4 h-4" />
                            <span>GOVERNMENT AUTHORIZED TRAILS</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
                            {t('routes_title')}
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1 max-w-2xl font-normal">
                            {t('routes_subtitle')}
                        </p>
                    </div>
                    <a href="/routes" className="text-sm font-bold text-slate-900 dark:text-white hover:underline flex items-center gap-1 font-display">
                        View all 2026 expeditions <ArrowRight className="w-4 h-4" />
                    </a>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="h-96 rounded-3xl bg-slate-200 dark:bg-slate-800" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {routes.map(route => (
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
                                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold tracking-wide bg-slate-950/80 backdrop-blur-md text-slate-100 shadow-sm border border-slate-800/80">
                                            {route.difficulty}
                                        </span>
                                    </div>

                                    <div className="absolute bottom-4 left-4 right-4 text-white">
                                        <h3 className="text-2xl font-extrabold tracking-tight leading-snug font-display drop-shadow-md">
                                            {route.name}
                                        </h3>
                                        <div className="flex items-center space-x-4 text-xs text-slate-300 mt-1.5 font-mono">
                                            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-amber-400" /> {route.duration_days} Days Duration</span>
                                            <span className="flex items-center gap-1"><Mountain className="w-3.5 h-3.5 text-amber-400" /> {route.max_altitude_meters}m Altitude</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6 space-y-6 flex-1 flex flex-col justify-between">
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal line-clamp-3">
                                        {route.description}
                                    </p>

                                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                                        <div>
                                            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block">Standard Package</span>
                                            <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                                                ${floatVal(route.price_usd).toLocaleString()} <span className="text-xs font-normal text-slate-500 font-sans">USD</span>
                                            </span>
                                        </div>
                                        <button
                                            onClick={() => {
                                                if (onSelectRouteForBooking) onSelectRouteForBooking(route);
                                                else onOpenBookingModal();
                                            }}
                                            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center space-x-1.5 active:scale-95"
                                        >
                                            <span>{t('route_book')}</span>
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Verified Sherpa Guides Directory Preview */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-6">
                    <div>
                        <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs font-bold uppercase tracking-wider mb-1">
                            <Award className="w-4 h-4" />
                            <span>IFMGA CERTIFIED MOUNTAINEERS</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
                            {t('guides_title')}
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1 max-w-2xl font-normal">
                            {t('guides_subtitle')}
                        </p>
                    </div>
                    <a href="/guides" className="text-sm font-bold text-slate-900 dark:text-white hover:underline flex items-center gap-1 font-display">
                        View all legendary Sherpas <ArrowRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {guides.slice(0, 3).map(guide => (
                        <div 
                            key={guide.id}
                            className="glass-card flex flex-col justify-between overflow-hidden group hover:-translate-y-1 transition-all duration-300"
                        >
                            <div>
                                <div className="relative h-72 w-full overflow-hidden bg-slate-900">
                                    <img 
                                        src={guide.profile_photo_url || fallbackGuidePhoto}
                                        alt={guide.full_name}
                                        onError={(e) => { e.target.src = fallbackGuidePhoto; }}
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-95"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                                    
                                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold tracking-wide bg-slate-950/80 backdrop-blur-md text-amber-400 shadow-sm border border-slate-800/80">
                                            Lic #{guide.license_number}
                                        </span>
                                        <div className="bg-amber-500 text-slate-950 p-1 rounded-md shadow-lg" title="Active IFMGA License">
                                            <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                                        </div>
                                    </div>

                                    <div className="absolute bottom-4 left-4 right-4">
                                        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-amber-500/90 text-slate-950 shadow-md mb-2">
                                            <Star className="w-3.5 h-3.5 fill-slate-950" />
                                            <span>{guide.summit_count}</span>
                                        </div>
                                        <h3 className="font-extrabold text-2xl text-white font-display tracking-tight drop-shadow-md">
                                            {guide.full_name}
                                        </h3>
                                        <p className="text-xs font-mono text-slate-300">
                                            {guide.experience_years} Years Alpine Guiding
                                        </p>
                                    </div>
                                </div>

                                <div className="p-6 space-y-4">
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-2 border-amber-500/60 pl-3 line-clamp-3">
                                        "{guide.bio}"
                                    </p>
                                </div>
                            </div>

                            <div className="p-6 pt-0 flex items-center justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block">Daily Stipend Rate</span>
                                    <span className="text-xl font-black text-slate-900 dark:text-white font-mono">
                                        ${floatVal(guide.daily_rate_usd).toLocaleString()} <span className="text-xs font-normal text-slate-500 font-sans">USD/day</span>
                                    </span>
                                </div>
                                <button
                                    onClick={onOpenBookingModal}
                                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center space-x-1 active:scale-95"
                                >
                                    <span>Assign Guide</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default Home;
