import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, Award, Globe, CheckCircle2, Search, Star, UserPlus, Mountain, Sparkles } from 'lucide-react';

const SherpaRegistry = ({ onOpenBookingModal }) => {
    const { t } = useLanguage();
    const [guides, setGuides] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchGuides = async () => {
            try {
                const res = await axios.get('http://localhost:8000/api/guides/');
                setGuides(res.data);
            } catch (err) {
                console.error("Failed to load guides:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchGuides();
    }, []);

    function floatVal(val) {
        return parseFloat(val) || 0;
    }

    const filteredGuides = guides.filter(g => 
        g.full_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        g.languages_spoken.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.summit_count.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const fallbackImage = "/guides/kami_rita.jpg";

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fadeIn">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-[11px] font-mono font-bold uppercase tracking-widest shadow-md">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400 dark:text-amber-600" />
                    <span>IFMGA Certified Registry</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
                    {t('guides_title')}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                    {t('guides_subtitle')}
                </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                <input
                    type="text"
                    placeholder="Search guide by name, language (e.g. French, German)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white outline-none transition-all shadow-sm font-medium"
                />
            </div>

            {/* Guide Cards Grid - Editorial Magazine Style */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="h-[480px] rounded-3xl bg-slate-200 dark:bg-slate-800" />
                    ))}
                </div>
            ) : filteredGuides.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-[#111827] rounded-3xl border border-dashed border-slate-300 dark:border-slate-800">
                    <Mountain className="w-12 h-12 mx-auto text-slate-400 mb-3" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">No matching Sherpa guides found</h3>
                    <p className="text-xs text-slate-500 mt-1">Try searching for another name or spoken language.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredGuides.map(guide => (
                        <div 
                            key={guide.id}
                            className="glass-card flex flex-col justify-between overflow-hidden group hover:-translate-y-1 transition-all duration-300"
                        >
                            <div>
                                {/* Large Editorial Portrait Header */}
                                <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-slate-900">
                                    <img 
                                        src={guide.profile_photo_url || fallbackImage}
                                        alt={guide.full_name}
                                        onError={(e) => { e.target.src = fallbackImage; }}
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-95"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                                    
                                    {/* Top badges */}
                                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                                        <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
                                            Lic: {guide.license_number}
                                        </span>
                                        <div className="bg-amber-500 text-slate-950 p-1.5 rounded-full shadow-lg" title="Active Government License">
                                            <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                                        </div>
                                    </div>

                                    {/* Bottom image overlay text */}
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-amber-500/90 text-slate-950 shadow-md mb-2">
                                            <Star className="w-3.5 h-3.5 fill-slate-950" />
                                            <span>{guide.summit_count}</span>
                                        </div>
                                        <h3 className="font-extrabold text-2xl text-white font-display tracking-tight drop-shadow-md">
                                            {guide.full_name}
                                        </h3>
                                        <p className="text-xs font-mono text-slate-300">
                                            {guide.experience_years} Years Alpine Guiding Experience
                                        </p>
                                    </div>
                                </div>

                                {/* Body Content */}
                                <div className="p-6 space-y-4">
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-2 border-amber-500/60 pl-3">
                                        "{guide.bio}"
                                    </p>

                                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800/80 flex items-center space-x-2.5 text-xs text-slate-700 dark:text-slate-300">
                                        <Globe className="w-4 h-4 text-slate-400 flex-shrink-0" />
                                        <span><strong className="font-semibold text-slate-900 dark:text-white">Languages:</strong> {guide.languages_spoken}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Footer Price & Action */}
                            <div className="p-6 pt-0 flex items-center justify-between">
                                <div>
                                    <span className="text-[10px] font-bold uppercase text-slate-400 block font-mono">Daily Stipend Rate</span>
                                    <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                                        ${floatVal(guide.daily_rate_usd).toLocaleString()} <span className="text-xs font-normal text-slate-500 font-sans">USD/day</span>
                                    </span>
                                </div>
                                <button
                                    onClick={onOpenBookingModal}
                                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center space-x-1.5 active:scale-95"
                                >
                                    <Sparkles className="w-4 h-4 text-amber-400 dark:text-amber-500" />
                                    <span>{t('guide_assign')}</span>
                                </button>
                            </div>

                        </div>
                    ))}
                </div>
            )}

        </div>
    );
};

export default SherpaRegistry;
