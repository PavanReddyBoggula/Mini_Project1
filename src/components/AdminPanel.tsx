import React from 'react';
import {
  TrendingUp,
  Users,
  Briefcase,
  AlertTriangle,
  Award,
  ArrowLeft,
  Trash2,
  Lock,
  PieChart
} from 'lucide-react';
import { Language, Job, Applicant } from '../types';
import { translations } from '../data/translations';

interface AdminPanelProps {
  lang: Language;
  onBack: () => void;
  jobs: Job[];
  applicants: Applicant[];
  blockedUnderageCount: number;
  onReset: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  lang,
  onBack,
  jobs,
  applicants,
  blockedUnderageCount,
  onReset,
}) => {
  const t = translations[lang];

  const totalHired = applicants.filter((a) => a.status === 'hired').length;
  const activeApplications = applicants.filter((a) => a.status === 'applied').length;

  return (
    <div className="bg-amber-50 rounded-3xl border-4 border-amber-400 overflow-hidden shadow-2xl" id="admin-panel-container">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 md:p-8 flex items-center justify-between border-b-4 border-slate-950">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            id="admin-back-btn"
            className="bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition-all"
            title="Go back"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <Lock size={18} className="text-orange-500 animate-pulse" />
              <h2 className="text-2xl font-black uppercase tracking-tight text-white">{t.adminPortal}</h2>
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mt-0.5">WorkBridge overall metrics & security blocks</p>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border-2 border-amber-200 rounded-2xl p-5 shadow-md space-y-2 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center shadow-inner font-black">
              <Briefcase size={22} />
            </div>
            <p className="text-xs text-amber-800 font-black uppercase tracking-wide">{t.totalJobs}</p>
            <p className="text-3xl font-black text-slate-800 leading-none">{jobs.length}</p>
            <span className="inline-block text-xs text-emerald-800 font-black bg-emerald-100 px-2 py-0.5 rounded-full uppercase">Active Feed</span>
          </div>

          <div className="bg-white border-2 border-amber-200 rounded-2xl p-5 shadow-md space-y-2 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-blue-100 border border-blue-300 text-blue-800 flex items-center justify-center shadow-inner font-black">
              <Users size={22} />
            </div>
            <p className="text-xs text-amber-800 font-black uppercase tracking-wide">{t.totalApplicants}</p>
            <p className="text-3xl font-black text-slate-800 leading-none">{applicants.length}</p>
            <span className="inline-block text-xs text-blue-800 font-black bg-blue-100 px-2 py-0.5 rounded-full uppercase">Registered Cards</span>
          </div>

          <div className="bg-white border-2 border-amber-200 rounded-2xl p-5 shadow-md space-y-2 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-red-100 border border-red-300 text-red-800 flex items-center justify-center shadow-inner font-black">
              <AlertTriangle size={22} />
            </div>
            <p className="text-xs text-amber-800 font-black uppercase tracking-wide">{t.underageBlocked}</p>
            <p className="text-3xl font-black text-slate-800 leading-none">{blockedUnderageCount}</p>
            <span className="inline-block text-xs text-red-800 font-black bg-red-100 px-2 py-0.5 rounded-full uppercase">Stopped Safety</span>
          </div>

          <div className="bg-white border-2 border-amber-200 rounded-2xl p-5 shadow-md space-y-2 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shadow-inner font-black">
              <Award size={22} />
            </div>
            <p className="text-xs text-amber-800 font-black uppercase tracking-wide">{t.hiredWorkers}</p>
            <p className="text-3xl font-black text-slate-800 leading-none">{totalHired}</p>
            <span className="inline-block text-xs text-amber-800 font-black bg-amber-100 px-2 py-0.5 rounded-full uppercase">Rate: {applicants.length ? Math.round((totalHired / applicants.length) * 100) : 0}%</span>
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-stone-50 border border-stone-200 rounded-3xl p-6">
            <h3 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
              <PieChart size={18} /> Application Statuses
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-stone-600">Hired Workers</span>
                  <span className="text-emerald-700">{totalHired} / {applicants.length}</span>
                </div>
                <div className="w-full bg-stone-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${applicants.length ? (totalHired / applicants.length) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-stone-600">Pending Applications</span>
                  <span className="text-blue-700">{activeApplications} / {applicants.length}</span>
                </div>
                <div className="w-full bg-stone-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${applicants.length ? (activeApplications / applicants.length) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-stone-600">Rejected Applications</span>
                  <span className="text-red-700">{applicants.filter(a => a.status === 'rejected').length} / {applicants.length}</span>
                </div>
                <div className="w-full bg-stone-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-red-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${applicants.length ? (applicants.filter(a => a.status === 'rejected').length / applicants.length) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-3xl p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-stone-800 flex items-center gap-2">
                <Trash2 size={18} className="text-red-500" /> Database Maintenance
              </h3>
              <p className="text-sm text-stone-500 font-medium leading-relaxed">
                If you are testing the platform and want to clear out all submitted worker applications, custom job posts, and restore the initial 20 preloaded clean jobs, click the reset button below.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (window.confirm('Are you sure you want to restore the initial database? All submitted applicants and custom jobs will be lost.')) {
                  onReset();
                }
              }}
              id="admin-reset-db-btn"
              className="mt-6 w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Trash2 size={16} />
              {t.resetData}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
