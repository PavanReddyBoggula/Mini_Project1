import React, { useState } from 'react';
import {
  Plus,
  Users,
  Briefcase,
  MapPin,
  IndianRupee,
  Phone,
  ArrowLeft,
  Check,
  X,
  AlertCircle,
  Sparkles,
  Award
} from 'lucide-react';
import { Job, Applicant, Language } from '../types';
import { translations } from '../data/translations';
import { getCategoryIcon } from './JobCard';

interface EmployerPanelProps {
  lang: Language;
  onBack: () => void;
  jobs: Job[];
  applicants: Applicant[];
  onAddJob: (job: Job) => void;
  onUpdateApplicantStatus: (applicantId: string, status: 'hired' | 'rejected') => void;
}

export const EmployerPanel: React.FC<EmployerPanelProps> = ({
  lang,
  onBack,
  jobs,
  applicants,
  onAddJob,
  onUpdateApplicantStatus,
}) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'post' | 'applicants'>('applicants');

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'delivery' | 'cleaning' | 'helper' | 'retail' | 'clerk' | 'construction' | 'gardener' | 'security' | 'laundry' | 'kitchen'>('retail');
  const [salary, setSalary] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [rules, setRules] = useState([
    'Always arrive on time.',
    'Speak politely to everyone.',
    'Keep your workspace clean.'
  ]);

  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const handleAddRule = () => {
    setRules([...rules, '']);
  };

  const handleRuleChange = (index: number, value: string) => {
    const updated = [...rules];
    updated[index] = value;
    setRules(updated);
  };

  const handleRemoveRule = (index: number) => {
    if (rules.length === 1) return;
    const updated = rules.filter((_, i) => i !== index);
    setRules(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !salary || !location || !description) {
      setFormError('Please fill all required fields.');
      return;
    }

    const cleanRules = rules.filter(r => r.trim() !== '');

    const newJob: Job = {
      id: `job-custom-${Date.now()}`,
      titleEn: title,
      titleHi: `${title} (सहायक)`,
      titleTe: `${title} (సహాయకుడు)`,
      category,
      salaryEn: `₹${Number(salary).toLocaleString('en-IN')} / month`,
      salaryHi: `₹${Number(salary).toLocaleString('en-IN')} / महीना`,
      salaryTe: `నెలకి ₹${Number(salary).toLocaleString('en-IN')}`,
      locationEn: location,
      locationHi: `${location} (हैदराबाद)`,
      locationTe: `${location} (హైదరాబాద్)`,
      descriptionEn: description,
      descriptionHi: `${description}। कोई शैक्षणिक योग्यता आवश्यक नहीं है।`,
      descriptionTe: `${description}। ఎటువంటి చదువు అవసరం లేదు.`,
      rulesEn: cleanRules.length > 0 ? cleanRules : ['Be regular', 'Be polite'],
      rulesHi: cleanRules.map(r => `${r} (नियम का पालन करें)`),
      rulesTe: cleanRules.map(r => `${r} (నియమాన్ని పాటించండి)`),
      employerName: 'Global Retailers Ltd.',
      employerPhone: '9900112233',
      postedDate: new Date().toISOString().split('T')[0]
    };

    onAddJob(newJob);
    setFormSuccess(true);
    setFormError('');

    // Reset Form
    setTitle('');
    setSalary('');
    setLocation('');
    setDescription('');
    setRules(['Always arrive on time.', 'Speak politely to everyone.', 'Keep your workspace clean.']);

    setTimeout(() => {
      setFormSuccess(false);
      setActiveTab('applicants');
    }, 2000);
  };

  return (
    <div className="bg-amber-50 rounded-3xl border-4 border-amber-400 overflow-hidden shadow-2xl" id="employer-panel-container">
      {/* Header */}
      <div className="bg-amber-400 text-amber-950 p-6 md:p-8 flex items-center justify-between border-b-4 border-amber-500">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            id="employer-back-btn"
            className="bg-white/40 hover:bg-white/60 text-amber-950 p-2.5 rounded-full transition-all border border-amber-600 shadow-sm"
            title="Go back"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight text-amber-950">{t.employerPortal}</h2>
            <p className="text-amber-900 text-xs font-bold uppercase tracking-wider">Post jobs and hire staff without resumes</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b-4 border-amber-200 bg-amber-100/50 p-2 gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('applicants')}
          id="tab-applicants"
          className={`flex-1 py-3.5 px-4 rounded-2xl font-black text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 border-2 ${
            activeTab === 'applicants'
              ? 'bg-emerald-500 text-white border-emerald-600 shadow-md'
              : 'text-amber-900 border-transparent hover:bg-amber-100'
          }`}
        >
          <Users size={18} />
          {t.viewApplicants} ({applicants.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('post')}
          id="tab-post"
          className={`flex-1 py-3.5 px-4 rounded-2xl font-black text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 border-2 ${
            activeTab === 'post'
              ? 'bg-emerald-500 text-white border-emerald-600 shadow-md'
              : 'text-amber-900 border-transparent hover:bg-amber-100'
          }`}
        >
          <Plus size={18} />
          {t.postAJob}
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-6 md:p-8">
        {activeTab === 'applicants' ? (
          <div className="space-y-6" id="applicants-list-tab">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-stone-800">Received Applications</h3>
              <span className="bg-stone-100 text-stone-600 text-xs font-bold px-3 py-1 rounded-full uppercase">
                {applicants.length} Candidates
              </span>
            </div>

            {applicants.length === 0 ? (
              <div className="text-center py-16 border-2 border-dashed border-stone-200 rounded-3xl bg-stone-50">
                <Users size={48} className="mx-auto text-stone-300 mb-4" />
                <p className="text-stone-500 font-bold text-lg">{t.noApplicants}</p>
                <p className="text-stone-400 text-sm mt-1">When job seekers apply for your roles, they will show up here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {applicants.map((app) => (
                  <div
                    key={app.id}
                    id={`applicant-card-${app.id}`}
                    className="bg-stone-50 border-2 border-stone-200 hover:border-emerald-800 rounded-3xl p-5 shadow-xs hover:shadow-md transition-all space-y-4"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-lg font-bold text-stone-900">{app.name}</h4>
                        <p className="text-xs font-bold text-[#1b4332] bg-emerald-50 px-2 py-0.5 rounded-md inline-block mt-1">
                          Applied for: {app.appliedJobTitle}
                        </p>
                      </div>

                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase border ${
                          app.status === 'hired'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : app.status === 'rejected'
                            ? 'bg-red-50 text-red-700 border-red-200'
                            : 'bg-stone-100 text-stone-700 border-stone-300'
                        }`}
                      >
                        {app.status === 'hired'
                          ? t.hiredStatus
                          : app.status === 'rejected'
                          ? t.rejectedStatus
                          : t.appliedStatus}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 border-t border-b border-stone-200/60 py-3 text-sm font-semibold text-stone-600">
                      <div>
                        <span className="text-xs text-stone-400 font-bold uppercase block">{t.applicantAge}</span>
                        <span className="text-stone-800 font-bold">{app.age} Years</span>
                      </div>
                      <div>
                        <span className="text-xs text-stone-400 font-bold uppercase block">{t.applicantPhone}</span>
                        <span className="text-stone-800 font-bold flex items-center gap-1">
                          <Phone size={14} className="text-[#1b4332]" />
                          {app.phone}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-xs text-stone-400 font-bold uppercase block">{t.applicantAadhar}</span>
                        <span className="text-stone-800 font-bold text-xs tracking-wider bg-stone-100 px-2 py-1 rounded-md inline-block">
                          {app.aadhar}
                        </span>
                      </div>
                      {app.pan && (
                        <div className="col-span-2">
                          <span className="text-xs text-stone-400 font-bold uppercase block">PAN Card:</span>
                          <span className="text-stone-800 font-bold text-xs tracking-wider bg-stone-100 px-2 py-1 rounded-md inline-block">
                            {app.pan}
                          </span>
                        </div>
                      )}
                    </div>

                    {app.status === 'applied' && (
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => onUpdateApplicantStatus(app.id, 'rejected')}
                          id={`reject-btn-${app.id}`}
                          className="flex-1 border-2 border-stone-300 hover:bg-stone-100 text-stone-700 font-bold py-2.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-1"
                        >
                          <X size={16} />
                          {t.rejectBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateApplicantStatus(app.id, 'hired')}
                          id={`hire-btn-${app.id}`}
                          className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold py-2.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-1 shadow-sm"
                        >
                          <Check size={16} />
                          {t.hireBtn}
                        </button>
                      </div>
                    )}

                    {app.status === 'hired' && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl flex items-center gap-2 font-bold text-sm">
                        <Award size={18} />
                        Successfully Hired! Call {app.name} at {app.phone} to start boarding.
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto" id="post-job-form-tab">
            <h3 className="text-xl font-bold text-stone-800 pb-2 border-b border-stone-100 flex items-center gap-2">
              <Plus size={20} className="text-[#1b4332]" />
              {t.postAJob}
            </h3>

            {formSuccess && (
              <div className="bg-emerald-50 border-2 border-emerald-200 text-emerald-800 p-4 rounded-2xl font-bold flex items-center gap-2">
                <Sparkles size={20} className="text-emerald-600 shrink-0" />
                Job successfully published to WorkBridge feed! Redirecting...
              </div>
            )}

            {formError && (
              <div className="bg-red-50 border-2 border-red-200 text-red-800 p-4 rounded-2xl font-semibold flex items-center gap-2">
                <AlertCircle size={20} className="text-red-600 shrink-0" />
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1">
                <label className="text-sm font-bold text-stone-700">{t.jobTitle} *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Retail Counter Staff"
                  required
                  className="px-4 py-3 bg-stone-50 border-2 border-stone-200 rounded-xl focus:outline-none focus:border-emerald-800 font-semibold"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-sm font-bold text-stone-700">{t.jobCategory} *</label>
                <select
                  value={category}
                  onChange={(e: any) => setCategory(e.target.value)}
                  className="px-4 py-3 bg-stone-50 border-2 border-stone-200 rounded-xl focus:outline-none focus:border-emerald-800 font-semibold"
                >
                  <option value="retail">{t.retail}</option>
                  <option value="cleaning">{t.cleaning}</option>
                  <option value="helper">{t.helper}</option>
                  <option value="clerk">{t.clerk}</option>
                  <option value="delivery">{t.delivery}</option>
                  <option value="construction">{t.construction}</option>
                  <option value="gardener">{t.gardener}</option>
                  <option value="security">{t.security}</option>
                  <option value="laundry">{t.laundry}</option>
                  <option value="kitchen">{t.kitchen}</option>
                </select>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-sm font-bold text-stone-700">{t.jobSalary} *</label>
                <input
                  type="number"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  placeholder="e.g. 13000"
                  required
                  className="px-4 py-3 bg-stone-50 border-2 border-stone-200 rounded-xl focus:outline-none focus:border-emerald-800 font-semibold"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-sm font-bold text-stone-700">{t.jobLocation} *</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Abids, Hyderabad"
                  required
                  className="px-4 py-3 bg-stone-50 border-2 border-stone-200 rounded-xl focus:outline-none focus:border-emerald-800 font-semibold"
                />
              </div>
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-sm font-bold text-stone-700">{t.jobDescription} *</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what the employee has to do daily..."
                required
                rows={3}
                className="px-4 py-3 bg-stone-50 border-2 border-stone-200 rounded-xl focus:outline-none focus:border-emerald-800 font-semibold"
              ></textarea>
            </div>

            {/* Rules editor */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-stone-700 flex justify-between items-center">
                <span>Rules & Public Work Guidelines (Very important for illiterate workers!) *</span>
                <button
                  type="button"
                  onClick={handleAddRule}
                  className="text-[#1b4332] hover:underline font-extrabold text-xs flex items-center gap-1"
                >
                  <Plus size={14} /> Add Guideline
                </button>
              </label>

              {rules.map((rule, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <span className="w-6 h-6 rounded-full bg-stone-100 border text-stone-500 font-bold flex items-center justify-center text-xs">
                    {index + 1}
                  </span>
                  <input
                    type="text"
                    value={rule}
                    onChange={(e) => handleRuleChange(index, e.target.value)}
                    placeholder="e.g. Walk politely with customers"
                    required
                    className="flex-1 px-4 py-2 bg-stone-50 border-2 border-stone-200 rounded-lg focus:outline-none focus:border-emerald-800 text-sm font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveRule(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0"
                    disabled={rules.length === 1}
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="submit"
              id="job-publish-submit"
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-lg py-4 rounded-2xl shadow-md transition-colors"
            >
              {t.submitJob}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
