import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LanguageToggle = ({ textColor = 'text-white' }) => {
    const { i18n } = useTranslation();

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'bn' : 'en';
        i18n.changeLanguage(newLang);
    };

    return (
        <button
            onClick={toggleLanguage}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-md text-sm font-bold ${textColor} transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm`}
            title="Switch Language"
        >
            <Globe size={18} className="text-secondary" />
            <span className="uppercase">{i18n.language === 'en' ? 'BN' : 'EN'}</span>
        </button>
    );
};

export default LanguageToggle;
