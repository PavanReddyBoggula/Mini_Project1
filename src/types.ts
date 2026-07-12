export type Language = 'en' | 'hi' | 'te';

export type UserRole = 'seeker' | 'employer' | 'admin';

export interface Job {
  id: string;
  titleEn: string;
  titleHi: string;
  titleTe: string;
  category: 'delivery' | 'cleaning' | 'helper' | 'retail' | 'clerk' | 'construction' | 'gardener' | 'security' | 'laundry' | 'kitchen';
  salaryEn: string;
  salaryHi: string;
  salaryTe: string;
  locationEn: string;
  locationHi: string;
  locationTe: string;
  descriptionEn: string;
  descriptionHi: string;
  descriptionTe: string;
  rulesEn: string[];
  rulesHi: string[];
  rulesTe: string[];
  employerName: string;
  employerPhone: string;
  postedDate: string;
}

export interface Applicant {
  id: string;
  name: string;
  age: number;
  phone: string;
  aadhar: string;
  pan?: string;
  appliedJobId: string;
  appliedJobTitle: string;
  appliedAt: string;
  status: 'applied' | 'hired' | 'rejected';
}

export interface UserProfile {
  name: string;
  age: number;
  phone: string;
  aadhar: string;
  pan?: string;
}
