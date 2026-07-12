import React, { useState } from 'react';
import {
  X,
  Volume2,
  VolumeX,
  MapPin,
  IndianRupee,
  Phone,
  User,
  ArrowLeft,
  CheckCircle,
  FileText,
  Volume1
} from 'lucide-react';
import { Job, Language, UserProfile } from '../types';
import { translations } from '../data/translations';
import { getCategoryIcon } from './JobCard';
import { speakText, stopSpeaking } from '../utils/speech';

interface JobDetailsProps {
  job: Job;
  lang: Language;
  onBack: () => void;
  onApply: (job: Job) => void;
  isApplying: boolean;
  userProfile: UserProfile | null;
}

export const JobDetails: React.FC<JobDetailsProps> = ({
  job,
  lang,
  onBack,
  onApply,
  isApplying,
  userProfile,
}) => {
  const t = translations[lang];
  const [isReading, setIsReading] = useState(false);

  const getTitle = () => {
    if (lang === 'hi') return job.titleHi;
    if (lang === 'te') return job.titleTe;
    return job.titleEn;
  };

  const getSalary = () => {
    if (lang === 'hi') return job.salaryHi;
    if (lang === 'te') return job.salaryTe;
    return job.salaryEn;
  };

  const getLocation = () => {
    if (lang === 'hi') return job.locationHi;
    if (lang === 'te') return job.locationTe;
    return job.locationEn;
  };

  const getDescription = () => {
    if (lang === 'hi') return job.descriptionHi;
    if (lang === 'te') return job.descriptionTe;
    return job.descriptionEn;
  };

  const getRules = () => {
    if (lang === 'hi') return job.rulesHi;
    if (lang === 'te') return job.rulesTe;
    return job.rulesEn;
  };

  const handleListenClick = () => {
    if (isReading) {
      stopSpeaking();
      setIsReading(false);
    } else {
      setIsReading(true);

      const title = getTitle();
      const salary = getSalary();
      const location = getLocation();
      const desc = getDescription();
      const rules = getRules();

      let textToSpeak = '';
      if (lang === 'hi') {
        textToSpeak = `नौकरी का नाम है: ${title}। वेतन है: ${salary}। स्थान है: ${location}। काम का विवरण: ${desc}। काम के नियम और निर्देश इस प्रकार हैं: ` +
          rules.map((r, i) => `नियम ${i + 1}: ${r}`).join('। ') +
          `। आवेदन करने के लिए, नीचे दिए गए हरे रंग के बटन को दबाएं।`;
      } else if (lang === 'te') {
        textToSpeak = `ఉద్యోగం పేరు: ${title}। జీతం: ${salary}। ప్రదేశం: ${location}। పని వివరాలు: ${desc}। పని నియమములు ఈ క్రింది విధంగా ఉన్నాయి: ` +
          rules.map((r, i) => `నియమం ${i + 1}: ${r}`).join('। ') +
          `। అప్లై చేయడానికి, క్రింద ఉన్న గ్రీన్ బటన్ నొక్కండి.`;
      } else {
        textToSpeak = `Job Title is: ${title}. Salary is: ${salary}. Location is: ${location}. Job description: ${desc}. Rules and guidelines: ` +
          rules.map((r, i) => `Rule ${i + 1}: ${r}`).join('. ') +
          `. To apply for this job, click the green button below.`;
      }

      speakText(textToSpeak, lang, () => {
        setIsReading(false);
      });
    }
  };

  React.useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  return (
    <div className="bg-amber-50 border-4 border-amber-400 rounded-3xl overflow-hidden shadow-2xl" id={`job-details-view-${job.id}`}>
      {/* Header Block */}
      <div className="bg-amber-400 text-amber-950 p-6 md:p-8 border-b-4 border-amber-500 relative">
        <button
          onClick={() => {
            stopSpeaking();
            onBack();
          }}
          id="job-detail-back-btn"
          className="absolute left-6 top-6 md:top-8 bg-white/40 hover:bg-white/60 text-amber-950 p-2.5 rounded-full transition-all border border-amber-600 shadow-sm"
          title="Go back"
        >
          <ArrowLeft size={20} />
        </button>
 
        <div className="flex flex-col items-center text-center mt-8">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-lg border-2 border-amber-500 mb-4 transform scale-110">
            {getCategoryIcon(job.category)}
          </div>
 
          <span className="bg-emerald-500 text-white text-xs font-black px-3.5 py-1.5 rounded-full uppercase mb-2 tracking-wider shadow-sm border border-emerald-600">
            {translations[lang][job.category] || job.category}
          </span>
 
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight max-w-xl leading-none text-amber-950">
            {getTitle()}
          </h2>
        </div>
      </div>
 
      {/* Main Container */}
      <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6">
        {/* Quick info row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 border-2 border-amber-200 rounded-2xl flex items-center gap-3 shadow-md">
            <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-black flex items-center justify-center shrink-0">
              ₹
            </div>
            <div>
              <p className="text-xs text-amber-800 font-extrabold uppercase tracking-wide">{t.salary}</p>
              <p className="text-base font-black text-slate-800">{getSalary()}</p>
            </div>
          </div>
 
          <div className="bg-white p-4 border-2 border-amber-200 rounded-2xl flex items-center gap-3 shadow-md">
            <div className="w-10 h-10 rounded-full bg-blue-100 border border-blue-300 text-blue-800 flex items-center justify-center shrink-0">
              <MapPin size={18} />
            </div>
            <div>
              <p className="text-xs text-amber-800 font-extrabold uppercase tracking-wide">{t.location}</p>
              <p className="text-base font-black text-slate-800 truncate">{getLocation()}</p>
            </div>
          </div>
 
          <div className="bg-white p-4 border-2 border-amber-200 rounded-2xl flex items-center gap-3 shadow-md sm:col-span-2 md:col-span-1">
            <div className="w-10 h-10 rounded-full bg-orange-100 border border-orange-300 text-orange-800 flex items-center justify-center shrink-0">
              <User size={18} />
            </div>
            <div>
              <p className="text-xs text-amber-800 font-extrabold uppercase tracking-wide">{t.employer}</p>
              <p className="text-base font-black text-slate-800 truncate">{job.employerName}</p>
            </div>
          </div>
        </div>
 
        {/* Read aloud banner */}
        <div className="bg-emerald-50 border-4 border-emerald-500 rounded-3xl p-5 flex flex-col sm:flex-row items-center gap-4 shadow-lg">
          <div className="w-12 h-12 bg-white rounded-full border-2 border-emerald-500 flex items-center justify-center text-emerald-600 animate-pulse shrink-0 shadow-md">
            <Volume2 size={24} />
          </div>
          <div className="flex-1 text-center sm:text-left min-w-0">
            <h4 className="font-black text-emerald-800 text-lg uppercase tracking-tight">
              {lang === 'hi' ? 'क्या आप पढ़ना नहीं चाहते? सुनिए!' : lang === 'te' ? 'చదవడం ఇష్టం లేదా? వినండి!' : 'Do not want to read? Listen!'}
            </h4>
            <p className="text-sm text-emerald-700 font-bold mt-0.5 leading-normal">
              {lang === 'hi'
                ? 'नीचे दिए गए बटन को दबाएं, हम आपको काम और सभी नियम बोलकर सुनाएंगे।'
                : lang === 'te'
                ? 'క్రింది బటన్ నొక్కండి, మేము మీకు పని మరియు అన్ని నియమాలను వినిపిస్తాము.'
                : 'Tap below and we will read all details and work instructions to you.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleListenClick}
            id="job-read-aloud-btn"
            className={`w-full sm:w-auto px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-wider shadow-md border-b-4 flex items-center justify-center gap-2 transition-all ${
              isReading
                ? 'bg-orange-500 hover:bg-orange-600 border-orange-700 text-white animate-pulse'
                : 'bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white'
            }`}
          >
            {isReading ? <VolumeX size={18} /> : <Volume2 size={18} />}
            {isReading ? t.stopListening : t.listenRules}
          </button>
        </div>
 
        {/* Job Description Card */}
        <div className="bg-white p-6 border-2 border-amber-200 rounded-3xl shadow-md space-y-3">
          <h3 className="text-lg font-black text-amber-900 border-b-2 border-amber-100 pb-2 uppercase tracking-tight">
            {lang === 'hi' ? 'काम के बारे में जानकारी' : lang === 'te' ? 'పని గురించిన వివరాలు' : 'About the Work'}
          </h3>
          <p className="text-slate-800 font-bold text-base leading-relaxed">
            {getDescription()}
          </p>
        </div>
 
        {/* Rules & Commands Card */}
        <div className="bg-white p-6 border-2 border-amber-200 rounded-3xl shadow-md space-y-4">
          <h3 className="text-lg font-black text-amber-900 border-b-2 border-amber-100 pb-2 flex items-center gap-2 uppercase tracking-tight">
            <FileText size={20} className="text-amber-800" />
            {t.rulesAndCommands}
          </h3>
          <ul className="space-y-3">
            {getRules().map((rule, index) => (
              <li
                key={index}
                className="flex items-start gap-3 bg-amber-50/50 border border-amber-200 rounded-xl p-3.5 font-bold text-slate-800 shadow-2xs"
              >
                <span className="w-6 h-6 rounded-full bg-amber-500 text-amber-950 flex items-center justify-center text-xs font-black shrink-0 mt-0.5 border border-amber-600">
                  {index + 1}
                </span>
                <span className="text-sm md:text-base leading-normal">{rule}</span>
              </li>
            ))}
          </ul>
        </div>
 
        {/* Footer actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onBack();
            }}
            id="job-detail-cancel"
            className="w-full sm:w-1/3 px-6 py-4 border-4 border-amber-400 hover:bg-amber-100 text-amber-950 font-black rounded-2xl transition-all shadow-md uppercase text-sm"
          >
            {t.goBack}
          </button>
 
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onApply(job);
            }}
            disabled={isApplying}
            id="job-detail-apply"
            className="w-full sm:w-2/3 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-lg px-8 py-4 rounded-2xl shadow-xl transition-all disabled:opacity-50 active:scale-98 flex items-center justify-center gap-2 border-b-8 border-emerald-700 uppercase"
          >
            <CheckCircle size={22} />
            {isApplying ? t.submitting : t.applyNow}
          </button>
        </div>
      </div>
    </div>
  );
};
