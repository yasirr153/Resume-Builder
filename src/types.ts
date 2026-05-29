export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  avatarUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  gpa: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Expert' | 'Fluent' | ''; 
  category: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  description: string;
  technologies: string;
  url: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: 'Native' | 'Fluent' | 'Professional' | 'Conversational' | '';
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface ReferenceItem {
  id: string;
  name: string;
  role: string;
  company: string;
  email: string;
  phone: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  awards: AwardItem[];
  references: ReferenceItem[];
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  templateId: 'chronos' | 'neomural' | 'aether';
  data: ResumeData;
  createdAt: string;
  updatedAt: string;
  atsScore?: number;
  atsFeedback?: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  subscriptionStatus: 'free' | 'premium';
  aiGenerationsUsed: number;
  maxGenerations: number;
}

export interface CoverLetter {
  id: string;
  resumeId: string;
  recipientName: string;
  recipientRole: string;
  companyName: string;
  jobDescription: string;
  content: string;
  createdAt: string;
}
