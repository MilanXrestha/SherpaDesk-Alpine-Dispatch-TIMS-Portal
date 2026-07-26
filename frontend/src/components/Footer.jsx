import React from 'react';
import { Mountain, ShieldCheck, Heart, Globe, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/80">
                    
                    {/* Brand Info */}
                    <div className="md:col-span-1 space-y-3">
                        <div className="flex items-center space-x-2 text-white font-bold text-lg">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-700 to-sky-500 flex items-center justify-center text-white">
                                <Mountain className="w-5 h-5" />
                            </div>
                            <span>SherpaDesk (EverestAI)</span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-400">
                            The enterprise trekking and expedition management system for Nepal. Official digital TIMS permit generator and high-altitude Sherpa dispatch network.
                        </p>
                        <div className="pt-1 flex items-center space-x-2 text-xs text-emerald-400 font-mono">
                            <ShieldCheck className="w-4 h-4" />
                            <span>Govt of Nepal TIMS Verified (#604928)</span>
                        </div>
                    </div>

                    {/* Quick Navigation */}
                    <div className="space-y-2">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">Expedition Routes</h4>
                        <ul className="space-y-1.5 text-xs">
                            <li><a href="/routes" className="hover:text-blue-400 transition-colors">Everest Base Camp (EBC) Trek</a></li>
                            <li><a href="/routes" className="hover:text-blue-400 transition-colors">Annapurna Circuit & Thorong La</a></li>
                            <li><a href="/routes" className="hover:text-blue-400 transition-colors">Langtang Valley & Tserko Ri</a></li>
                            <li><a href="/routes" className="hover:text-blue-400 transition-colors">Manaslu Circuit (Restricted Area)</a></li>
                        </ul>
                    </div>

                    {/* Sherpa Network */}
                    <div className="space-y-2">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">Sherpa Directory</h4>
                        <ul className="space-y-1.5 text-xs">
                            <li><a href="/guides" className="hover:text-blue-400 transition-colors">IFMGA / UIAGM Certified Guides</a></li>
                            <li><a href="/guides" className="hover:text-blue-400 transition-colors">Everest Record Holders</a></li>
                            <li><a href="/guides" className="hover:text-blue-400 transition-colors">High-Altitude Rescue Specialists</a></li>
                            <li><a href="/guides" className="hover:text-blue-400 transition-colors">Guide License Verification</a></li>
                        </ul>
                    </div>

                    {/* Contact & Support */}
                    <div className="space-y-2.5">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">Himalayan Dispatch Office</h4>
                        <div className="space-y-1.5 text-xs">
                            <div className="flex items-center space-x-2">
                                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                                <span>Thamel Marg, Kathmandu, Nepal</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                                <span>+977-1-4440292 (24/7 Heli Rescue)</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Mail className="w-3.5 h-3.5 text-sky-400" />
                                <span>dispatch@everestai.nepal</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
                    <p>© 2026 SherpaDesk (EverestAI) Technologies Nepal Pvt. Ltd. All rights reserved.</p>
                    <div className="flex items-center space-x-4">
                        <span className="flex items-center gap-1 text-slate-400">
                            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> for Himalayan mountaineers 🇳🇵
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
