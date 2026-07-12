import React from 'react';
import {
  Briefcase,
  MapPin,
  IndianRupee,
  Phone,
  User,
  Volume2,
  Calendar,
  Shield,
  Trash2,
  Sparkles,
  Shirt,
  Utensils,
  Hammer,
  Flower,
  ShoppingBag,
  FileText,
  Bike
} from 'lucide-react';
import { Job, Language } from '../types';
import { translations } from '../data/translations';

interface JobCardProps {
  job: Job;
  lang: Language;
  onSelect: (job: Job) => void;
  onListen: (job: Job, e: React.MouseEvent) => void;
  isListening: boolean;
}

export const getCategoryIcon = (category: string) => {
  const size = 26;
  switch (category) {
    case 'delivery':
      return <Bike size={size} className="text-orange-600" />;
    case 'cleaning':
      return <Sparkles size={size} className="text-emerald-600" />;
    case 'helper':
      return <ShoppingBag size={size} className="text-blue-600" />;
    case 'retail':
      return <ShoppingBag size={size} className="text-pink-600" />;
    case 'clerk':
      return <FileText size={size} className="text-purple-600" />;
    case 'construction':
      return <Hammer size={size} className="text-amber-600" />;
    case 'gardener':
      return <Flower size={size} className="text-green-600" />;
    case 'security':
      return <Shield size={size} className="text-indigo-600" />;
    case 'laundry':
      return <Shirt size={size} className="text-sky-600" />;
    case 'kitchen':
      return <Utensils size={size} className="text-rose-600" />;
    default:
      return <Briefcase size={size} className="text-stone-600" />;
  }
};

export const getCategoryBorderColor = (category: string) => {
  switch (category) {
    case 'delivery': return 'border-orange-400';
    case 'cleaning': return 'border-emerald-400';
    case 'helper': return 'border-blue-400';
    case 'retail': return 'border-pink-400';
    case 'clerk': return 'border-indigo-400';
    case 'construction': return 'border-amber-500';
    case 'gardener': return 'border-lime-400';
    case 'security': return 'border-slate-400';
    case 'laundry': return 'border-purple-400';
    case 'kitchen': return 'border-rose-400';
    default: return 'border-amber-400';
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'delivery': return 'bg-orange-50 border-orange-300';
    case 'cleaning': return 'bg-emerald-50 border-emerald-300';
    case 'helper': return 'bg-blue-50 border-blue-300';
    case 'retail': return 'bg-pink-50 border-pink-300';
    case 'clerk': return 'bg-purple-50 border-purple-300';
    case 'construction': return 'bg-amber-50 border-amber-300';
    case 'gardener': return 'bg-green-50 border-green-300';
    case 'security': return 'bg-indigo-50 border-indigo-300';
    case 'laundry': return 'bg-sky-50 border-sky-300';
    case 'kitchen': return 'bg-rose-50 border-rose-300';
    default: return 'bg-stone-50 border-stone-300';
  }
};

export const JobCard: React.FC<JobCardProps> = ({
  job,
  lang,
  onSelect,
  onListen,
  isListening,
}) => {
  const t = translations[lang];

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

  const getCategoryLabel = () => {
    return t[job.category] || job.category;
  };

  return (
    <div
      id={`job-card-${job.id}`}
      className={`bg-white border-4 ${getCategoryBorderColor(job.category)} hover:scale-[1.03] rounded-3xl p-5 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-5 cursor-pointer relative overflow-hidden group`}
      onClick={() => onSelect(job)}
    >
      {/* Category Icon Badge */}
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 shrink-0 bg-white shadow-inner ${getCategoryColor(job.category)}`}>
        {getCategoryIcon(job.category)}
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="bg-amber-100 border border-amber-300 text-amber-900 text-xs font-black px-2.5 py-1 rounded-full uppercase">
              {getCategoryLabel()}
            </span>
            <span className="text-emerald-800 bg-emerald-50 border-2 border-emerald-300 text-xs font-black px-2.5 py-1 rounded-full flex items-center gap-0.5 uppercase">
              ✓ {t.noEducationRequired}
            </span>
          </div>

          <h3 className="text-xl font-black text-slate-800 group-hover:text-amber-950 transition-colors uppercase tracking-tight line-clamp-1 mb-2">
            {getTitle()}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-slate-700 mb-4">
            <div className="flex items-center gap-1.5 text-sm font-bold">
              <MapPin size={16} className="text-amber-600 shrink-0" />
              <span className="truncate">{getLocation()}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-black text-emerald-700">
              <IndianRupee size={16} className="text-emerald-600 shrink-0" />
              <span>{getSalary()}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1 col-span-2 font-semibold">
              <Calendar size={14} />
              <span>Posted {job.postedDate}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons inside Card */}
        <div className="flex items-center gap-3 mt-2 flex-wrap">
          <button
            type="button"
            onClick={(e) => onListen(job, e)}
            id={`job-listen-btn-${job.id}`}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all border-b-4 shadow ${
              isListening
                ? 'bg-orange-500 text-white border-orange-700 animate-pulse'
                : 'bg-amber-400 hover:bg-amber-500 text-amber-950 border-amber-600 hover:scale-102'
            }`}
          >
            <Volume2 size={16} className={isListening ? 'animate-bounce shrink-0' : 'shrink-0'} />
            {isListening ? t.stopListening : t.listenRules}
          </button>
          
          <span className="ml-auto text-xs font-black uppercase text-amber-950 group-hover:translate-x-1 transition-transform flex items-center gap-1 bg-amber-50 border border-amber-300 px-3.5 py-1.5 rounded-full">
            {lang === 'te' ? 'వివరాలు →' : lang === 'hi' ? 'विवरण →' : 'Details →'}
          </span>
        </div>
      </div>
    </div>
  );
};
