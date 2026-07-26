import React, { createContext, useState, useContext } from 'react';

const translations = {
    en: {
        // Navbar
        nav_title: "SherpaDesk",
        nav_subtitle: "Alpine Dispatch & TIMS Portal",
        nav_routes: "Trek Routes",
        nav_guides: "Sherpa Guides",
        nav_dashboard: "Expedition Portal",
        nav_book_now: "Book Expedition",
        nav_login: "Climber Portal",
        nav_logout: "Sign Out",
        
        // Hero Section
        hero_tag: "Official Ministry of Tourism & IFMGA Partner",
        hero_title: "Summit the Himalayas with the Legends Who Know Them Best.",
        hero_desc: "Connect directly with world-record IFMGA-certified Sherpa mountaineers, book classic alpine trekking routes, and generate official Government of Nepal TIMS digital permits in real time.",
        hero_cta_explore: "Explore 2026 Expeditions",
        hero_cta_verify: "Verify TIMS Permit Card",
        
        // Live Weather Ticker
        ticker_title: "LIVE KHUMBU & ANNAPURNA TELEMETRY",
        ticker_ebc: "Everest Base Camp (5,364m): -12°C | O2: 50% | Clear Skies",
        ticker_annapurna: "Thorong La Pass (5,416m): -14°C | Wind: 35km/h | Stable",
        ticker_manaslu: "Larkya La (5,160m): -9°C | O2: 53% | Light Snow",
        
        // Routes Directory
        routes_title: "Iconic Himalayan Expeditions",
        routes_subtitle: "Select an authorized trekking route to view elevation profiles, Sherpa availability, and government TIMS permit requirements.",
        route_days: "Days Duration",
        route_alt: "Max Altitude",
        route_price: "per climber (USD)",
        route_book: "Reserve Expedition & Generate Permit",
        
        // Sherpa Registry
        guides_title: "Legendary Sherpa Mountaineers",
        guides_subtitle: "Work directly with Nepal's most experienced high-altitude mountaineers and world record summitters. Every guide holds an active Ministry of Tourism & IFMGA license.",
        guide_summit: "Summit Profile",
        guide_license: "License No",
        guide_rate: "Daily Stipend Rate",
        guide_assign: "Request Guide Assignment",
        
        // Dashboard
        dash_title: "Expedition Documentation & TIMS Portal",
        dash_subtitle: "Manage active bookings, verify climber insurance policies, and download official Government of Nepal TIMS digital permit cards and tax invoices.",
        dash_climber: "Climber & Passport",
        dash_route: "Expedition Route",
        dash_guide: "Assigned Guide",
        dash_status: "Permit Status",
        dash_actions: "Official Documents",
        btn_permit_pdf: "Download TIMS Permit Card (PDF)",
        btn_invoice_pdf: "Download Tax Invoice (PDF)",
        
        // Modal
        modal_title: "Expedition Reservation & Digital TIMS Issuance",
        modal_desc: "Fill in climber identification details to automatically generate your official TIMS digital permit card and reserve your Sherpa guide.",
        label_name: "Climber Full Name (as on Passport)",
        label_email: "Climber Email Address",
        label_passport: "Passport Number",
        label_nationality: "Nationality",
        label_route: "Select Trekking Route",
        label_guide: "Select Preferred Sherpa Guide",
        label_date: "Expedition Departure Date",
        label_payment: "Payment Gateway",
        // Auth & Navigation
        nav_signin: "Sign In",
        nav_signup: "Create Account",
        auth_modal_title: "Alpine Dispatch Portal Access",
        auth_tab_signin: "Sign In",
        auth_tab_signup: "Create Account",
        auth_email: "Email Address",
        auth_pass: "Password",
        auth_name: "Full Name",
        auth_role: "Account Role",
        auth_role_climber: "International Climber / Mountaineer",
        auth_role_admin: "Trekking Agency Dispatcher / Admin",
        auth_btn_signin: "Sign In to Portal",
        auth_btn_signup: "Create Verified Account",
        auth_demo_fill: "Quick Demo Autofill:",
        auth_demo_admin: "Agency Admin (Ang Dorje)",
        auth_demo_climber: "Climber (Alex Honnold)",
        
        btn_confirm: "Confirm & Generate Digital TIMS Permit",
        btn_cancel: "Cancel Reservation"
    },
    ne: {
        // Navbar
        nav_title: "शेर्पा डेस्क",
        nav_subtitle: "हिमाली अभियान र टिम्स पोर्टल",
        nav_routes: "पदयात्रा मार्गहरू",
        nav_guides: "शेर्पा गाइडहरू",
        nav_dashboard: "अभियान पोर्टल",
        nav_book_now: "अभियान बुकिङ",
        nav_login: "आरोही पोर्टल",
        nav_logout: "लगआउट",
        
        // Auth & Navigation
        nav_signin: "साइन इन",
        nav_signup: "खाता खोल्नुहोस्",
        auth_modal_title: "हिमाली पोर्टल पहुँच",
        auth_tab_signin: "साइन इन",
        auth_tab_signup: "नयाँ खाता",
        auth_email: "ईमेल ठेगाना",
        auth_pass: "पासवर्ड",
        auth_name: "पूरा नाम",
        auth_role: "खाता भूमिका",
        auth_role_climber: "अन्तर्राष्ट्रिय आरोही",
        auth_role_admin: "एजेन्सी व्यवस्थापक / टिम्स अधिकृत",
        auth_btn_signin: "पोर्टलमा प्रवेश गर्नुहोस्",
        auth_btn_signup: "खाता निर्माण गर्नुहोस्",
        auth_demo_fill: "डेमो खाता भर्नुहोस्:",
        auth_demo_admin: "एजेन्सी एडमिन (आङ दोर्जे)",
        auth_demo_climber: "आरोही (एलेक्स हनल्ड)",
        
        // Hero Section
        hero_tag: "नेपाल सरकार र IFMGA आधिकारिक साझेदार",
        hero_title: "हिमालका असली नायकहरूसँग सगरमाथा र हिमालय यात्रा गर्नुहोस्।",
        hero_desc: "विश्व रेकर्ड धारी प्रमाणित IFMGA शेर्पा गाइडहरूसँग जोडिनुहोस्, प्रमुख हिमाली पदयात्रा मार्गहरू बुक गर्नुहोस् र नेपाल सरकारको आधिकारिक डिजिटल टिम्स अनुमति पत्र तत्काल प्राप्त गर्नुहोस्।",
        hero_cta_explore: "२०२६ का मार्गहरू हेर्नुहोस्",
        hero_cta_verify: "अनुमति पत्र प्रमाणीकरण",
        
        // Live Weather Ticker
        ticker_title: "प्रत्यक्ष हिमाली मौसम अपडेट",
        ticker_ebc: "सगरमाथा आधार शिविर (५,३६४ मिटर): -१२°C | अक्सिजन: ५०%",
        ticker_annapurna: "थोरङ ला पास (५,४१६ मिटर): -१४°C | हावा: ३५ किमी/घन्टा",
        ticker_manaslu: "लार्के ला (५,१६० मिटर): -९°C | हल्का हिमपात",
        
        // Routes Directory
        routes_title: "प्रमुख हिमाली पदयात्रा मार्गहरू",
        routes_subtitle: "उचाइ विवरण, शेर्पा उपलब्धता र नेपाल सरकारको टिम्स अनुमति आवश्यकताहरू हेर्न पदयात्रा मार्ग छान्नुहोस्।",
        route_days: "दिनको अवधि",
        route_alt: "अधिकतम उचाइ",
        route_price: "प्रति आरोही (अमेरिकी डलर)",
        route_book: "बुकिङ गर्नुहोस् र अनुमति पत्र लिनुहोस्",
        
        // Sherpa Registry
        guides_title: "विश्वविख्यात शेर्पा आरोहीहरू",
        guides_subtitle: "नेपालका सबैभन्दा अनुभवी उच्च-हिमाली आरोही र विश्व रेकर्ड धारीहरूसँग प्रत्यक्ष जोडिनुहोस्। सबै गाइडहरू पर्यटन मन्त्रालयबाट इजाजतपत्र प्राप्त हुनुहुन्छ।",
        guide_summit: "आरोहण विवरण",
        guide_license: "इजाजतपत्र नं",
        guide_rate: "दैनिक पारिश्रमिक",
        guide_assign: "गाइड नियुक्ति माग गर्नुहोस्",
        
        // Dashboard
        dash_title: "अभियान कागजात र टिम्स पोर्टल",
        dash_subtitle: "सक्रिय बुकिङहरू व्यवस्थापन गर्नुहोस् र नेपाल सरकारको आधिकारिक टिम्स डिजिटल अनुमति पत्र र कर बीजक (PDF) डाउनलोड गर्नुहोस्।",
        dash_climber: "आरोही र राहदानी",
        dash_route: "अभियान मार्ग",
        dash_guide: "नियुक्त गाइड",
        dash_status: "अनुमति स्थिति",
        dash_actions: "आधिकारिक कागजातहरू",
        btn_permit_pdf: "टिम्स अनुमति पत्र डाउनलोड (PDF)",
        btn_invoice_pdf: "कर बीजक डाउनलोड (PDF)",
        
        // Modal
        modal_title: "अभियान आरक्षण र डिजिटल टिम्स जारी",
        modal_desc: "आधिकारिक टिम्स डिजिटल अनुमति पत्र स्वतः निर्माण गर्न र शेर्पा गाइड रिजर्भ गर्न राहदानी विवरण भर्नुहोस्।",
        label_name: "आरोहीको पूरा नाम (राहदानी अनुसार)",
        label_email: "ईमेल ठेगाना",
        label_passport: "राहदानी नम्बर",
        label_nationality: "नागरिकता",
        label_route: "पदयात्रा मार्ग छान्नुहोस्",
        label_guide: "मनपर्ने शेर्पा गाइड छान्नुहोस्",
        label_date: "प्रस्थान मिति",
        label_payment: "भुक्तानी माध्यम (eSewa/Khalti)",
        btn_confirm: "पुष्टि गर्नुहोस् र डिजिटल टिम्स जारी गर्नुहोस्",
        btn_cancel: "रद्द गर्नुहोस्"
    }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ne' : 'en');
    };

    const t = (key) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
