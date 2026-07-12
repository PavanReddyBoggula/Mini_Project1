import React from 'react';
import { Language } from '../types';

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  currentLanguage,
  onLanguageChange,
}) => {
  return (
    <div className="flex items-center bg-white border-4 border-amber-400 rounded-full p-1 shadow-md" id="lang-selector-container">
      <button
        type="button"
        onClick={() => onLanguageChange('en')}
        id="lang-btn-en"
        className={`w-10 h-10 flex items-center justify-center rounded-full font-black text-sm transition-all ${
          currentLanguage === 'en'
            ? 'bg-emerald-500 text-white shadow-md transform scale-105 border-2 border-emerald-600'
            : 'text-amber-950 hover:bg-amber-100'
        }`}
        title="English"
      >
        A
      </button>
      <button
        type="button"
        onClick={() => onLanguageChange('hi')}
        id="lang-btn-hi"
        className={`w-10 h-10 flex items-center justify-center rounded-full font-black text-sm transition-all ${
          currentLanguage === 'hi'
            ? 'bg-emerald-500 text-white shadow-md transform scale-105 border-2 border-emerald-600'
            : 'text-amber-950 hover:bg-amber-100'
        }`}
        title="हिंदी (Hindi)"
      >
        अ
      </button>
      <button
        type="button"
        onClick={() => onLanguageChange('te')}
        id="lang-btn-te"
        className={`w-10 h-10 flex items-center justify-center rounded-full font-black text-sm transition-all ${
          currentLanguage === 'te'
            ? 'bg-emerald-500 text-white shadow-md transform scale-105 border-2 border-emerald-600'
            : 'text-amber-950 hover:bg-amber-100'
        }`}
        title="తెలుగు (Telugu)"
      >
        అ
      </button>
    </div>
  );
};
