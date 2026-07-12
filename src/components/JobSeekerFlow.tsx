import React, { useState, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  User,
  Phone,
  FileText,
  Clock,
  Sparkles,
  Award
} from 'lucide-react';
import { Language, UserProfile } from '../types';
import { translations } from '../data/translations';
import { VoiceInput } from './VoiceInput';
import { speakText, stopSpeaking } from '../utils/speech';

interface JobSeekerFlowProps {
  lang: Language;
  onBack: () => void;
  onSuccess: (profile: UserProfile) => void;
  onBlockUnderage: () => void;
}

export const JobSeekerFlow: React.FC<JobSeekerFlowProps> = ({
  lang,
  onBack,
  onSuccess,
  onBlockUnderage,
}) => {
  const t = translations[lang];

  // Form states
  const [name, setName] = useState('');
  const [ageStr, setAgeStr] = useState('');
  const [phone, setPhone] = useState('');
  const [aadhar, setAadhar] = useState('');
  const [pan, setPan] = useState('');

  // Flow states
  const [status, setStatus] = useState<'form' | 'underage-warning' | 'granted'>('form');
  const [errorMsg, setErrorMsg] = useState('');
  const [isReadingPrompt, setIsReadingPrompt] = useState(false);

  // Play introductory speech on mount
  useEffect(() => {
    let timer = setTimeout(() => {
      handlePlayPrompt(t.promptFormStart);
    }, 500);

    return () => {
      clearTimeout(timer);
      stopSpeaking();
    };
  }, [lang]);

  const handlePlayPrompt = (text: string) => {
    setIsReadingPrompt(true);
    speakText(text, lang, () => {
      setIsReadingPrompt(false);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    stopSpeaking();

    // Verification
    if (!name.trim()) {
      setErrorMsg(t.errorFillAll);
      speakText(t.errorFillSpeech, lang);
      return;
    }

    const ageVal = parseInt(ageStr, 10);
    if (isNaN(ageVal) || ageVal <= 0) {
      setErrorMsg(t.errorFillAll);
      speakText(t.errorFillSpeech, lang);
      return;
    }

    if (phone.length < 10) {
      setErrorMsg(t.errorFillAll);
      speakText(t.errorFillSpeech, lang);
      return;
    }

    if (aadhar.length < 12) {
      setErrorMsg(t.errorFillAll);
      speakText(t.errorFillSpeech, lang);
      return;
    }

    // Age Gate Check (18+)
    if (ageVal < 18) {
      onBlockUnderage();
      setStatus('underage-warning');
      speakText(t.warningSpeech, lang);
      return;
    }

    // Access Granted
    const profile: UserProfile = {
      name,
      age: ageVal,
      phone,
      aadhar,
      pan: pan || undefined,
    };

    setStatus('granted');
    speakText(t.successAccessSpeech, lang);

    setTimeout(() => {
      onSuccess(profile);
    }, 3000);
  };

  return (
    <div className="bg-amber-50 rounded-3xl border-4 border-amber-400 overflow-hidden shadow-2xl" id="seeker-flow-container">
      {/* Header */}
      <div className="bg-amber-400 text-amber-950 p-6 md:p-8 flex items-center justify-between border-b-4 border-amber-500">
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              stopSpeaking();
              onBack();
            }}
            id="seeker-back-btn"
            className="bg-white/40 hover:bg-white/60 text-amber-950 p-2.5 rounded-full transition-all border border-amber-600 shadow-sm"
            title="Go back"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight text-amber-950">{t.fillYourDetails}</h2>
            <p className="text-amber-900 text-xs font-bold uppercase tracking-wider">Verification & Access</p>
          </div>
        </div>

        {/* Audio helper button */}
        <button
          onClick={() => handlePlayPrompt(t.promptFormStart)}
          id="play-instructions-btn"
          className={`p-3 rounded-full border-2 shadow-md transition-all ${
            isReadingPrompt 
              ? 'bg-orange-500 border-orange-600 text-white animate-pulse' 
              : 'bg-white border-amber-500 text-amber-950 hover:bg-amber-100'
          }`}
          title="Listen to Instructions"
        >
          <Volume2 size={22} className={isReadingPrompt ? 'animate-bounce' : ''} />
        </button>
      </div>

      {status === 'form' && (
        <div className="p-6 md:p-8 max-w-xl mx-auto space-y-6">
          {/* Tip Banner */}
          <div className="bg-emerald-100 border-4 border-emerald-500 rounded-3xl p-5 flex items-center gap-3 shadow-md animate-pulse">
            <div className="w-10 h-10 bg-white border-2 border-emerald-500 rounded-full flex items-center justify-center text-emerald-600 shrink-0 shadow">
              <Volume2 size={18} />
            </div>
            <p className="text-sm font-black text-emerald-800 uppercase tracking-tight">{t.speakDetailsTip}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" id="seeker-profile-form">
            {errorMsg && (
              <div className="bg-red-50 border-4 border-red-400 text-red-800 p-4 rounded-2xl font-black text-sm uppercase">
                ⚠️ {errorMsg}
              </div>
            )}

            <div className="space-y-4">
              <VoiceInput
                id="seeker-name"
                label={t.nameLabel}
                placeholder={t.namePlaceholder}
                value={name}
                onChange={setName}
                lang={lang}
              />

              <VoiceInput
                id="seeker-age"
                label={t.ageLabel}
                placeholder={t.agePlaceholder}
                value={ageStr}
                onChange={setAgeStr}
                lang={lang}
                type="number"
              />

              <VoiceInput
                id="seeker-phone"
                label={t.phoneLabel}
                placeholder={t.phonePlaceholder}
                value={phone}
                onChange={(val) => setPhone(val.slice(0, 10))}
                lang={lang}
                type="number"
              />

              <VoiceInput
                id="seeker-aadhar"
                label={t.aadharLabel}
                placeholder={t.aadharPlaceholder}
                value={aadhar}
                onChange={(val) => setAadhar(val.slice(0, 12))}
                lang={lang}
                type="number"
              />

              <VoiceInput
                id="seeker-pan"
                label={t.panLabel}
                placeholder={t.panPlaceholder}
                value={pan}
                onChange={setPan}
                lang={lang}
              />
            </div>

            <button
              type="submit"
              id="seeker-form-submit-btn"
              className="w-full mt-6 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xl py-5 rounded-2xl shadow-xl border-b-8 border-emerald-700 hover:scale-[1.01] transition-all uppercase"
            >
              {t.submitBtn}
            </button>
          </form>
        </div>
      )}

      {status === 'underage-warning' && (
        <div className="p-8 max-w-md mx-auto text-center space-y-6" id="underage-warning-view">
          <div className="w-20 h-20 bg-red-100 border-4 border-red-500 text-red-600 rounded-full flex items-center justify-center mx-auto animate-bounce shadow">
            <AlertTriangle size={40} />
          </div>

          <h3 className="text-3xl font-black uppercase text-red-600 tracking-tight">{t.warningTitle}</h3>
          <p className="text-red-950 font-bold text-base leading-relaxed bg-red-100 p-5 rounded-3xl border-4 border-red-400 shadow-inner">
            {t.warningMessage}
          </p>

          <div className="pt-4 flex flex-col gap-3">
            <button
              onClick={() => speakText(t.warningSpeech, lang)}
              id="warning-listen-again-btn"
              className="py-4 px-6 bg-orange-500 hover:bg-orange-600 border-b-4 border-orange-700 text-white font-black rounded-2xl flex items-center justify-center gap-2 uppercase tracking-wide shadow transition-all active:translate-y-0.5"
            >
              <Volume2 size={18} />
              {lang === 'hi' ? 'चेतावनी दोबारा सुनें' : lang === 'te' ? 'హెచ్చరిక మళ్ళీ వినండి' : 'Listen Warning Again'}
            </button>
            <button
              onClick={() => setStatus('form')}
              id="warning-edit-btn"
              className="py-4 px-6 bg-white border-4 border-amber-400 hover:bg-amber-100 text-amber-950 font-black rounded-2xl transition-all uppercase tracking-wide shadow"
            >
              {lang === 'hi' ? 'उम्र ठीक करें' : lang === 'te' ? 'వయస్సు సవరించు' : 'Correct My Age'}
            </button>
          </div>
        </div>
      )}

      {status === 'granted' && (
        <div className="p-10 max-w-md mx-auto text-center space-y-6" id="access-granted-view">
          <div className="w-24 h-24 bg-emerald-100 border-4 border-emerald-500 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-pulse shadow">
            <CheckCircle size={56} />
          </div>

          <h3 className="text-3xl font-black uppercase tracking-tight text-emerald-800">{t.successAccessGranted}</h3>
          <p className="text-slate-800 font-bold text-lg leading-relaxed">
            {lang === 'hi'
              ? 'सत्यापन सफल रहा! आपके लिए नौकरियां खोली जा रही हैं...'
              : lang === 'te'
              ? 'ధృవీకరణ విజయవంతమైంది! మీ కోసం ఉద్యోగాలు తెరవబడుతున్నాయి...'
              : 'Welcome aboard! Loading jobs for you...'}
          </p>

          <div className="w-16 h-2 bg-emerald-500 border border-emerald-600 rounded-full mx-auto animate-ping"></div>
        </div>
      )}
    </div>
  );
};
