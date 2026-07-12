import React, { useState, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  User,
  Building,
  Lock,
  ArrowLeft,
  CheckCircle,
  Briefcase,
  Sparkles,
  Award,
  Phone,
  LogOut,
  MapPin,
  Calendar,
  AlertTriangle,
  Users
} from 'lucide-react';
import { Language, Job, Applicant, UserProfile } from './types';
import { initialJobs } from './data/initialJobs';
import { translations } from './data/translations';
import { LanguageSelector } from './components/LanguageSelector';
import { SpeakerIndicator } from './components/SpeakerIndicator';
import { JobCard } from './components/JobCard';
import { JobDetails } from './components/JobDetails';
import { JobSeekerFlow } from './components/JobSeekerFlow';
import { EmployerPanel } from './components/EmployerPanel';
import { AdminPanel } from './components/AdminPanel';
import { speakText, stopSpeaking } from './utils/speech';

export default function App() {
  // Persistence states
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('wb_lang');
    return (saved as Language) || 'en';
  });

  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('wb_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('wb_jobs');
    return saved ? JSON.parse(saved) : initialJobs;
  });

  const [applicants, setApplicants] = useState<Applicant[]>(() => {
    const saved = localStorage.getItem('wb_applicants');
    return saved ? JSON.parse(saved) : [];
  });

  const [blockedUnderageCount, setBlockedUnderageCount] = useState<number>(() => {
    const saved = localStorage.getItem('wb_blocked_count');
    return saved ? parseInt(saved, 10) : 0;
  });

  // App routing/flow
  const [currentFlow, setCurrentFlow] = useState<'home' | 'seeker-form' | 'seeker-jobs' | 'employer' | 'admin'>('home');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [appliedJobSuccess, setAppliedJobSuccess] = useState<Job | null>(null);

  // Audio/TTS states
  const [isSpeakingJobId, setIsSpeakingJobId] = useState<string | null>(null);
  const [globalSpeakerPlaying, setGlobalSpeakerPlaying] = useState(false);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('wb_lang', lang);
  }, [lang]);

  useEffect(() => {
    if (userProfile) {
      localStorage.setItem('wb_profile', JSON.stringify(userProfile));
    } else {
      localStorage.removeItem('wb_profile');
    }
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('wb_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('wb_applicants', JSON.stringify(applicants));
  }, [applicants]);

  useEffect(() => {
    localStorage.setItem('wb_blocked_count', blockedUnderageCount.toString());
  }, [blockedUnderageCount]);

  // Read page heading on homepage load/language toggle
  useEffect(() => {
    if (currentFlow === 'home') {
      const homePrompt = lang === 'hi' 
        ? 'बिना रिज्यूमे के नौकरी पाएं। वर्कब्रिज में आपका स्वागत है। मुझे नौकरी चाहिए के लिए हरे रंग का बटन दबाएं।'
        : lang === 'te'
        ? 'రెజ్యూమే లేకుండా ఉద్యోగం పొందండి. వర్క్‌బ్రిడ్జ్‌కు స్వాగతం. నాకు ఉద్యోగం కావాలి కోసం ఆకుపచ్చ బటన్‌ను నొక్కండి.'
        : 'Find a job without a resume. Welcome to WorkBridge. Click the green button, I want a job, to start.';
      
      const timer = setTimeout(() => {
        speakText(homePrompt, lang);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [currentFlow, lang]);

  const handleLanguageChange = (newLang: Language) => {
    stopSpeaking();
    setLang(newLang);
    setGlobalSpeakerPlaying(false);
    setIsSpeakingJobId(null);
  };

  const handleJobSeekerRegister = (profile: UserProfile) => {
    setUserProfile(profile);
    setCurrentFlow('seeker-jobs');
  };

  const handleBlockUnderage = () => {
    setBlockedUnderageCount((prev) => prev + 1);
  };

  const handleListenJobRules = (job: Job, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpeakingJobId === job.id) {
      stopSpeaking();
      setIsSpeakingJobId(null);
      setGlobalSpeakerPlaying(false);
    } else {
      setIsSpeakingJobId(job.id);
      setGlobalSpeakerPlaying(true);
      
      const title = lang === 'hi' ? job.titleHi : lang === 'te' ? job.titleTe : job.titleEn;
      const salary = lang === 'hi' ? job.salaryHi : lang === 'te' ? job.salaryTe : job.salaryEn;
      const rules = lang === 'hi' ? job.rulesHi : lang === 'te' ? job.rulesTe : job.rulesEn;
      
      let text = '';
      if (lang === 'hi') {
        text = `नौकरी का नाम: ${title}। वेतन है: ${salary}। काम के नियम: ` + rules.map((r, i) => `${i + 1}: ${r}`).join('। ');
      } else if (lang === 'te') {
        text = `ఉద్యోగం: ${title}। జీతం: ${salary}। పని నిబంధనలు: ` + rules.map((r, i) => `${i + 1}: ${r}`).join('। ');
      } else {
        text = `Job: ${title}. Salary is: ${salary}. Worker rules are: ` + rules.map((r, i) => `${i + 1}: ${r}`).join('. ');
      }

      speakText(text, lang, () => {
        setIsSpeakingJobId(null);
        setGlobalSpeakerPlaying(false);
      });
    }
  };

  const handleApplyJob = (job: Job) => {
    if (!userProfile) return;
    
    // Check if already applied
    const alreadyApplied = applicants.some(
      (a) => a.aadhar === userProfile.aadhar && a.appliedJobId === job.id
    );

    if (!alreadyApplied) {
      const newApplicant: Applicant = {
        id: `applicant-${Date.now()}`,
        name: userProfile.name,
        age: userProfile.age,
        phone: userProfile.phone,
        aadhar: userProfile.aadhar,
        pan: userProfile.pan,
        appliedJobId: job.id,
        appliedJobTitle: lang === 'hi' ? job.titleHi : lang === 'te' ? job.titleTe : job.titleEn,
        appliedAt: new Date().toISOString().split('T')[0],
        status: 'applied'
      };
      setApplicants((prev) => [newApplicant, ...prev]);
    }

    setSelectedJob(null);
    setAppliedJobSuccess(job);
    speakText(translations[lang].appliedSpeech, lang);
  };

  const handleAddJob = (newJob: Job) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  const handleUpdateApplicantStatus = (applicantId: string, status: 'hired' | 'rejected') => {
    setApplicants((prev) =>
      prev.map((app) => (app.id === applicantId ? { ...app, status } : app))
    );
  };

  const handleResetDatabase = () => {
    setJobs(initialJobs);
    setApplicants([]);
    setBlockedUnderageCount(0);
    setUserProfile(null);
    setCurrentFlow('home');
    setSelectedJob(null);
    setAppliedJobSuccess(null);
    stopSpeaking();
    alert('System Database reset to clean preloaded status!');
  };

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-amber-50 text-slate-800 font-sans antialiased relative flex flex-col justify-between border-8 border-amber-400" id="app-root">
      {/* Speaker Indicator Fab */}
      <SpeakerIndicator
        isPlaying={globalSpeakerPlaying || isSpeakingJobId !== null}
        onStop={() => {
          setIsSpeakingJobId(null);
          setGlobalSpeakerPlaying(false);
        }}
        lang={lang}
      />

      {/* Main Card Shell */}
      <div className="w-full max-w-5xl mx-auto px-4 py-6 md:py-10 flex-1 flex flex-col justify-start">
        {/* Top Header Bar */}
        <header className="flex items-center justify-between mb-8 md:mb-12" id="global-header">
          {/* Logo with Green Badge */}
          <div
            onClick={() => {
              stopSpeaking();
              setSelectedJob(null);
              setAppliedJobSuccess(null);
              setCurrentFlow('home');
            }}
            className="flex items-center gap-4 cursor-pointer group"
            id="logo-container"
          >
            <div className="bg-white p-2 rounded-full shadow-inner group-hover:scale-105 transition-all border border-amber-300">
              <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-black text-2xl shadow-sm">
                W
              </div>
            </div>
            <h1 className="text-3xl font-black text-amber-950 uppercase tracking-tighter">
              Work<span className="font-normal text-amber-700">Bridge</span>
            </h1>
          </div>

          {/* Language Toggle */}
          <LanguageSelector currentLanguage={lang} onLanguageChange={handleLanguageChange} />
        </header>

        {/* Dynamic Screens */}
        <main className="flex-1">
          {currentFlow === 'home' && (
            <div className="flex flex-col items-center justify-center text-center space-y-8 md:space-y-12 py-6" id="homepage-flow">
              {/* Voice Badge */}
              <div
                className="bg-white px-6 py-3 rounded-full border-4 border-emerald-500 animate-pulse text-emerald-700 font-black text-sm uppercase flex items-center gap-2 shadow-md cursor-pointer hover:bg-emerald-50 transition-colors"
                onClick={() => speakText(t.voiceFirst, lang)}
                id="voice-badge"
              >
                <Volume2 size={20} className="text-emerald-500 shrink-0" />
                <span>{t.voiceFirst}</span>
              </div>

              {/* Headlines */}
              <div className="space-y-4 max-w-3xl">
                <h1 className="text-5xl md:text-7xl font-black text-amber-950 uppercase tracking-tighter leading-[1.1]">
                  {t.heroTitle}
                </h1>
                <p className="text-lg md:text-2xl text-amber-900/80 font-black uppercase tracking-wider">
                  {t.heroSubtitle}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-5 w-full max-w-md md:pt-4">
                {/* SEEKER BUTTON (GREEN) */}
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    if (userProfile) {
                      setCurrentFlow('seeker-jobs');
                    } else {
                      setCurrentFlow('seeker-form');
                    }
                  }}
                  id="seeker-flow-trigger"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-black uppercase text-2xl py-6 px-10 rounded-3xl flex items-center justify-center gap-4 shadow-2xl border-b-8 border-emerald-700 hover:scale-[1.03] transition-all"
                >
                  <User size={28} className="shrink-0" />
                  <span>{t.wantJob}</span>
                </button>

                {/* EMPLOYER BUTTON (CORAL) */}
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setCurrentFlow('employer');
                  }}
                  id="employer-flow-trigger"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-black uppercase text-2xl py-6 px-10 rounded-3xl flex items-center justify-center gap-4 shadow-2xl border-b-8 border-orange-700 hover:scale-[1.03] transition-all"
                >
                  <Building size={28} className="shrink-0" />
                  <span>{t.wantHire}</span>
                </button>
              </div>

              {/* Admin login helper link */}
              <div className="pt-6">
                <button
                  onClick={() => {
                    stopSpeaking();
                    setCurrentFlow('admin');
                  }}
                  id="admin-flow-trigger"
                  className="text-amber-900 hover:text-amber-950 font-black uppercase text-xs tracking-wider flex items-center gap-1.5 py-2.5 px-4 rounded-xl hover:bg-amber-100 border border-amber-300 transition-all shadow-sm"
                >
                  <Lock size={14} />
                  {t.adminLogin}
                </button>
              </div>
            </div>
          )}

          {/* Seeker Form Registration */}
          {currentFlow === 'seeker-form' && (
            <JobSeekerFlow
              lang={lang}
              onBack={() => setCurrentFlow('home')}
              onSuccess={handleJobSeekerRegister}
              onBlockUnderage={handleBlockUnderage}
            />
          )}

          {/* Seeker Job List Feed */}
          {currentFlow === 'seeker-jobs' && !selectedJob && !appliedJobSuccess && (
            <div className="space-y-6" id="job-feed-view">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-4 border-amber-300 pb-5">
                <div>
                  <h2 className="text-4xl font-black text-amber-950 uppercase tracking-tighter">{t.availableJobs}</h2>
                  <p className="text-amber-800 font-black text-xs uppercase tracking-wider mt-1">{t.jobSubtitle}</p>
                </div>

                <div className="flex items-center gap-3">
                  {userProfile && (
                    <div className="bg-white border-2 border-amber-400 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-md">
                      <User size={16} className="text-emerald-600 shrink-0" />
                      <span className="text-xs font-black text-amber-900 uppercase truncate max-w-[120px]">
                        {userProfile.name} ({userProfile.age}y)
                      </span>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      setUserProfile(null);
                      setCurrentFlow('home');
                    }}
                    id="seeker-logout-btn"
                    className="p-2.5 bg-white border border-amber-300 text-amber-950 hover:bg-amber-100 rounded-xl transition-all shadow-sm"
                    title="Change user details"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </div>

              {/* Job Grid Feed */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {jobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    lang={lang}
                    onSelect={(selected) => setSelectedJob(selected)}
                    onListen={(listeningJob, e) => handleListenJobRules(listeningJob, e)}
                    isListening={isSpeakingJobId === job.id}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Job Details Screen */}
          {currentFlow === 'seeker-jobs' && selectedJob && (
            <JobDetails
              job={selectedJob}
              lang={lang}
              onBack={() => setSelectedJob(null)}
              onApply={handleApplyJob}
              isApplying={false}
              userProfile={userProfile}
            />
          )}

          {/* Application Success Screen with Worker Rules & Commands */}
          {currentFlow === 'seeker-jobs' && appliedJobSuccess && (
            <div className="bg-white rounded-3xl border-4 border-amber-400 p-6 md:p-10 max-w-2xl mx-auto text-center space-y-6 md:space-y-8 shadow-2xl" id="seeker-success-card">
              <div className="w-24 h-24 bg-emerald-100 border-4 border-emerald-500 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce shadow-lg">
                <CheckCircle size={56} />
              </div>

              <div className="space-y-3">
                <h3 className="text-3xl font-black uppercase tracking-tight text-emerald-800">{t.congratsTitle}</h3>
                <p className="text-slate-800 font-bold text-lg max-w-xl mx-auto leading-relaxed">
                  {t.congratsMessage}
                </p>
              </div>

              {/* Public Workplace commands & guidelines visual box */}
              <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5 text-left space-y-4 shadow-inner">
                <h4 className="font-black text-amber-900 flex items-center gap-2 border-b-2 border-amber-100 pb-2 uppercase tracking-tight">
                  <Sparkles className="text-orange-500 shrink-0" size={18} />
                  {lang === 'hi' ? 'महत्वपूर्ण बातें (याद रखें):' : lang === 'te' ? 'ముఖ్యమైన విషయాలు (గుర్తుంచుకోండి):' : 'Important Instructions (Remember):'}
                </h4>

                <ul className="space-y-2.5 text-sm font-bold text-slate-800">
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-700 bg-emerald-100 border border-emerald-300 w-5 h-5 rounded-full flex items-center justify-center font-black text-xs shrink-0">✓</span>
                    <span>{lang === 'hi' ? 'हमेशा समय पर काम पर पहुंचें।' : lang === 'te' ? 'ఎల్లప్పుడూ సమయానికి పనికి వెళ్ళండి.' : 'Always arrive on time for work.'}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-700 bg-emerald-100 border border-emerald-300 w-5 h-5 rounded-full flex items-center justify-center font-black text-xs shrink-0">✓</span>
                    <span>{lang === 'hi' ? 'साफ-सुथरे कपड़े पहनें और अपने नाखून साफ रखें।' : lang === 'te' ? 'శుభ్రమైన బట్టలు వేసుకోండి మరియు గోర్లు శుభ్రంగా ఉంచుకోండి.' : 'Wear neat and tidy clothes.'}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-700 bg-emerald-100 border border-emerald-300 w-5 h-5 rounded-full flex items-center justify-center font-black text-xs shrink-0">✓</span>
                    <span>{lang === 'hi' ? 'सार्वजनिक स्थान पर ग्राहकों से मुस्कुराकर और प्यार से बात करें।' : lang === 'te' ? 'కస్టమర్లతో చిరునవ్వుతో మరియు మర్యాదగా మాట్లాడండి.' : 'Talk with a smile and speak politely to customers.'}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-700 bg-emerald-100 border border-emerald-300 w-5 h-5 rounded-full flex items-center justify-center font-black text-xs shrink-0">✓</span>
                    <span>{lang === 'hi' ? 'यदि कोई संदेह हो, तो तुरंत अपने मैनेजर से पूछें।' : lang === 'te' ? 'ఏదైనా సందేహం ఉంటే వెంటనే మేనేజర్‌ని అడగండి.' : 'Ask your manager immediately if you have any doubt.'}</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => speakText(translations[lang].appliedSpeech, lang)}
                  id="success-play-again-btn"
                  className="w-full sm:w-1/2 py-4 bg-orange-500 hover:bg-orange-600 border-b-4 border-orange-700 text-white font-black uppercase rounded-2xl flex items-center justify-center gap-2 shadow transition-all hover:scale-102"
                >
                  <Volume2 size={20} />
                  {lang === 'hi' ? 'दोबारा निर्देश सुनें' : lang === 'te' ? 'సూచనలను మళ్ళీ వినండి' : 'Listen Instructions Again'}
                </button>
                
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setAppliedJobSuccess(null);
                  }}
                  id="success-back-to-jobs"
                  className="w-full sm:w-1/2 bg-emerald-500 hover:bg-emerald-600 border-b-4 border-emerald-700 text-white font-black uppercase rounded-2xl py-4 shadow transition-all hover:scale-102"
                >
                  {t.backToJobs}
                </button>
              </div>
            </div>
          )}

          {/* Employer Job Portal */}
          {currentFlow === 'employer' && (
            <EmployerPanel
              lang={lang}
              onBack={() => setCurrentFlow('home')}
              jobs={jobs}
              applicants={applicants}
              onAddJob={handleAddJob}
              onUpdateApplicantStatus={handleUpdateApplicantStatus}
            />
          )}

          {/* Admin Control Portal */}
          {currentFlow === 'admin' && (
            <AdminPanel
              lang={lang}
              onBack={() => setCurrentFlow('home')}
              jobs={jobs}
              applicants={applicants}
              blockedUnderageCount={blockedUnderageCount}
              onReset={handleResetDatabase}
            />
          )}
        </main>
      </div>

      {/* Humble Footer */}
      <footer className="text-center py-6 text-xs text-amber-900 font-black uppercase tracking-wider border-t-4 border-amber-400 bg-amber-100/50 w-full shrink-0" id="global-footer">
        © 2026 WorkBridge India • Tailored for accessibility & offline-first usability.
      </footer>
    </div>
  );
}
