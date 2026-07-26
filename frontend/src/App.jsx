import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import RoutesDirectory from './pages/RoutesDirectory';
import SherpaRegistry from './pages/SherpaRegistry';
import ClimberDashboard from './pages/ClimberDashboard';

function App() {
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalTab, setAuthModalTab] = useState('signin');
    const [preSelectedRoute, setPreSelectedRoute] = useState(null);
    const [routesList, setRoutesList] = useState([]);
    const [guidesList, setGuidesList] = useState([]);

    useEffect(() => {
        const loadModalData = async () => {
            try {
                const [routesRes, guidesRes] = await Promise.all([
                    axios.get('http://localhost:8000/api/routes/'),
                    axios.get('http://localhost:8000/api/guides/')
                ]);
                setRoutesList(routesRes.data);
                setGuidesList(guidesRes.data);
            } catch (err) {
                console.error("Error fetching modal data:", err);
            }
        };
        loadModalData();
    }, []);

    const handleOpenBookingModal = (route = null) => {
        if (route && route.id) {
            setPreSelectedRoute(route);
        } else {
            setPreSelectedRoute(null);
        }
        setIsBookingModalOpen(true);
    };

    const handleOpenAuthModal = (tab = 'signin') => {
        setAuthModalTab(tab);
        setIsAuthModalOpen(true);
    };

    const handleBookingSuccess = (newBooking) => {
        console.log("Expedition Booked Successfully & TIMS Permit Issued:", newBooking);
    };

    return (
        <AuthProvider>
            <LanguageProvider>
                <BrowserRouter>
                    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-200">
                        
                        <Navbar 
                            onOpenBookingModal={() => handleOpenBookingModal()} 
                            onOpenAuthModal={(tab) => handleOpenAuthModal(tab)}
                        />

                        <main className="flex-grow">
                            <Routes>
                                <Route 
                                    path="/" 
                                    element={
                                        <Home 
                                            onOpenBookingModal={() => handleOpenBookingModal()} 
                                            onSelectRouteForBooking={(r) => handleOpenBookingModal(r)} 
                                        />
                                    } 
                                />
                                <Route 
                                    path="/routes" 
                                    element={
                                        <RoutesDirectory 
                                            onSelectRouteForBooking={(r) => handleOpenBookingModal(r)} 
                                        />
                                    } 
                                />
                                <Route 
                                    path="/guides" 
                                    element={
                                        <SherpaRegistry 
                                            onOpenBookingModal={() => handleOpenBookingModal()} 
                                        />
                                    } 
                                />
                                <Route 
                                    path="/dashboard" 
                                    element={
                                        <ClimberDashboard 
                                            onOpenBookingModal={() => handleOpenBookingModal()} 
                                        />
                                    } 
                                />
                            </Routes>
                        </main>

                        <Footer />

                        <BookingModal
                            isOpen={isBookingModalOpen}
                            onClose={() => setIsBookingModalOpen(false)}
                            routes={routesList}
                            guides={guidesList}
                            preSelectedRoute={preSelectedRoute}
                            onBookingSuccess={handleBookingSuccess}
                        />

                        <AuthModal
                            isOpen={isAuthModalOpen}
                            onClose={() => setIsAuthModalOpen(false)}
                            initialTab={authModalTab}
                        />

                    </div>
                </BrowserRouter>
            </LanguageProvider>
        </AuthProvider>
    );
}

export default App;
