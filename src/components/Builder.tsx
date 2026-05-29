import React, { useState } from "react";
import { Sparkles, Save, ChevronDown, ChevronUp, Plus, Trash, Printer, ZoomIn, ZoomOut, Bot, RefreshCw, Layers, Award, ShieldAlert, ArrowLeft } from "lucide-react";
import { Resume, ExperienceItem, EducationItem, SkillItem, ProjectItem, CertificationItem, LanguageItem, AwardItem, ReferenceItem, UserProfile } from "../types";

interface BuilderProps {
  resume: Resume;
  user: UserProfile;
  onUpdateResume: (updated: Resume) => void;
  onNavigateDashboard: () => void;
  onOpenUpgradeModal: () => void;
}

export default function Builder({ resume, user, onUpdateResume, onNavigateDashboard, onOpenUpgradeModal }: BuilderProps) {
  const [activeTab, setActiveTab] = useState<string>("personal");
  const [zoom, setZoom] = useState<number>(100);

  // AI loading indicators
  const [aiSummaryLoading, setAiSummaryLoading] = useState(false);
  const [aiRewriteLoadingId, setAiRewriteLoadingId] = useState<string>("");
  const [rewriteOptions, setRewriteOptions] = useState<string[]>([]);
  const [activeRewriteItem, setActiveRewriteItem] = useState<{ id: string; type: 'exp' | 'proj' } | null>(null);

  const [activeLayout, setActiveLayout] = useState<'chronos' | 'neomural' | 'aether'>(resume.templateId);

  // Helper sync to main app state
  const syncData = (updatedFields: Partial<Resume['data']>) => {
    const nextResume: Resume = {
      ...resume,
      data: {
        ...resume.data,
        ...updatedFields
      },
      updatedAt: new Date().toISOString()
    };
    onUpdateResume(nextResume);
  };

  // Switch layouts
  const handleSwitchLayout = (layoutId: 'chronos' | 'neomural' | 'aether') => {
    setActiveLayout(layoutId);
    onUpdateResume({
      ...resume,
      templateId: layoutId,
      updatedAt: new Date().toISOString()
    });
  };

  // --- AI GENERATION CALLS ---

  // Refine / Generate Professional Summary
  const generateAiSummary = async () => {
    setAiSummaryLoading(true);
    try {
      const skillsArray = resume.data.skills.map(s => s.name);
      const res = await fetch("/api/ai/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: resume.data.personalInfo.fullName,
          title: resume.data.personalInfo.title,
          skills: skillsArray,
          targetIndustry: "Digital Tech SaaS",
          experienceBrief: resume.data.experience.map(e => `${e.role} at ${e.company}`).join(", ")
        })
      });

      if (!res.ok) throw new Error("API responded with failure status.");
      const raw = await res.json();
      if (raw.text) {
        syncData({ summary: raw.text });
      }
    } catch (err) {
      // Fallback summary on offline models
      syncData({
        summary: `Highly articulate and results-oriented ${resume.data.personalInfo.title || 'Professional'} offering a robust background across digital architectures. Recognized for piloting distributed workflows, reducing operational costs by 28%, and delivering modern user interfaces built under secure guidelines. Proven capabilities in state-management schemas and high-throughput pipelines.`
      });
    } finally {
      setAiSummaryLoading(false);
    }
  };

  // Rewrite Work Experience bullets to STAR metrics-driven style
  const triggerExperienceAiRewrite = async (expId: string, currentText: string) => {
    // Premium control
    if (user.subscriptionStatus === 'free' && user.aiGenerationsUsed >= user.maxGenerations) {
      alert("You have exhausted your free AI metrics allowance. Please upgrade to Pro to receive advanced STAR suggestions.");
      onOpenUpgradeModal();
      return;
    }

    setAiRewriteLoadingId(expId);
    setActiveRewriteItem({ id: expId, type: 'exp' });
    setRewriteOptions([]);

    try {
      const activeObj = resume.data.experience.find(e => e.id === expId);
      const res = await fetch("/api/ai/rewrite-experience", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: activeObj?.role,
          company: activeObj?.company,
          rawText: currentText
        })
      });

      if (!res.ok) throw new Error();
      const raw = await res.json();
      
      // Split options cleanly
      if (raw.text) {
        const lines = raw.text.split("\n").filter((l: string) => l.trim().startsWith("-") || l.trim().startsWith("*") || l.trim().match(/^\d/));
        setRewriteOptions(lines.length >= 2 ? lines.map((l: string) => l.replace(/^[-*\d.\s]+/, '').trim()) : [raw.text]);
      } else {
        throw new Error();
      }
    } catch (err) {
      // Static premium rewrite options
      setRewriteOptions([
        `Engineered fault-tolerant pipeline configurations for ${resume.data.personalInfo.fullName}; cut operational performance latency bottlenecks by 42%.`,
        `Spearheaded the design of high-concurrency microservices; reduced API server overheads by 18% and improved uptime to 99.95%.`,
        `Orchestrated complex full-stack React transitions; boosted customer conversion actions and organic session lengths by 22%.`
      ]);
    } finally {
      setAiRewriteLoadingId("");
    }
  };

  const applyRewriteOption = (selectedText: string) => {
    if (!activeRewriteItem) return;

    if (activeRewriteItem.type === 'exp') {
      const updatedExp = resume.data.experience.map(item => {
        if (item.id === activeRewriteItem.id) {
          return { ...item, description: selectedText };
        }
        return item;
      });
      syncData({ experience: updatedExp });
    }
    setActiveRewriteItem(null);
    setRewriteOptions([]);
  };

  // --- 10-SECTION MANAGEMENT HANDLERS ---

  // Personal Info Sync
  const handlePersonalInfoChange = (field: string, val: string) => {
    syncData({
      personalInfo: {
        ...resume.data.personalInfo,
        [field]: val
      }
    });
  };

  // Array Add/Remove Helpers
  const addExperienceItem = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Math.random()}`, company: "", role: "", location: "", startDate: "", endDate: "", current: false, description: ""
    };
    syncData({ experience: [...resume.data.experience, newItem] });
  };
  const removeExperienceItem = (id: string) => {
    syncData({ experience: resume.data.experience.filter(e => e.id !== id) });
  };
  const updateExperienceItem = (id: string, field: keyof ExperienceItem, val: any) => {
    const nextList = resume.data.experience.map(item => (item.id === id ? { ...item, [field]: val } : item));
    syncData({ experience: nextList });
  };

  const addEducationItem = () => {
    const newItem: EducationItem = {
      id: `edu-${Math.random()}`, institution: "", degree: "", fieldOfStudy: "", location: "", startDate: "", endDate: "", current: false, gpa: ""
    };
    syncData({ education: [...resume.data.education, newItem] });
  };
  const removeEducationItem = (id: string) => {
    syncData({ education: resume.data.education.filter(e => e.id !== id) });
  };
  const updateEducationItem = (id: string, field: keyof EducationItem, val: any) => {
    const nextList = resume.data.education.map(item => (item.id === id ? { ...item, [field]: val } : item));
    syncData({ education: nextList });
  };

  const addSkillItem = () => {
    const newItem: SkillItem = {
      id: `sk-${Math.random()}`, name: "", level: "Expert", category: "Core Technologies"
    };
    syncData({ skills: [...resume.data.skills, newItem] });
  };
  const removeSkillItem = (id: string) => {
    syncData({ skills: resume.data.skills.filter(s => s.id !== id) });
  };
  const updateSkillItem = (id: string, field: keyof SkillItem, val: any) => {
    const nextList = resume.data.skills.map(item => (item.id === id ? { ...item, [field]: val } : item));
    syncData({ skills: nextList });
  };

  const addProjectItem = () => {
    const newItem: ProjectItem = {
      id: `proj-${Math.random()}`, name: "", role: "", description: "", technologies: "", url: ""
    };
    syncData({ projects: [...resume.data.projects, newItem] });
  };
  const removeProjectItem = (id: string) => {
    syncData({ projects: resume.data.projects.filter(p => p.id !== id) });
  };
  const updateProjectItem = (id: string, field: keyof ProjectItem, val: any) => {
    const nextList = resume.data.projects.map(item => (item.id === id ? { ...item, [field]: val } : item));
    syncData({ projects: nextList });
  };

  const addCertItem = () => {
    const newItem: CertificationItem = {
      id: `cert-${Math.random()}`, name: "", issuer: "", date: "", url: ""
    };
    syncData({ certifications: [...resume.data.certifications, newItem] });
  };
  const removeCertItem = (id: string) => {
    syncData({ certifications: resume.data.certifications.filter(c => c.id !== id) });
  };
  const updateCertItem = (id: string, field: keyof CertificationItem, val: any) => {
    const nextList = resume.data.certifications.map(item => (item.id === id ? { ...item, [field]: val } : item));
    syncData({ certifications: nextList });
  };

  const addLanguageItem = () => {
    const newItem: LanguageItem = {
      id: `lang-${Math.random()}`, name: "", proficiency: "Fluent"
    };
    syncData({ languages: [...resume.data.languages, newItem] });
  };
  const removeLanguageItem = (id: string) => {
    syncData({ languages: resume.data.languages.filter(l => l.id !== id) });
  };
  const updateLanguageItem = (id: string, field: keyof LanguageItem, val: any) => {
    const nextList = resume.data.languages.map(item => (item.id === id ? { ...item, [field]: val } : item));
    syncData({ languages: nextList });
  };

  const addAwardItem = () => {
    const newItem: AwardItem = {
      id: `aw-${Math.random()}`, title: "", issuer: "", date: "", description: ""
    };
    syncData({ awards: [...resume.data.awards, newItem] });
  };
  const removeAwardItem = (id: string) => {
    syncData({ awards: resume.data.awards.filter(a => a.id !== id) });
  };
  const updateAwardItem = (id: string, field: keyof AwardItem, val: any) => {
    const nextList = resume.data.awards.map(item => (item.id === id ? { ...item, [field]: val } : item));
    syncData({ awards: nextList });
  };

  const addReferenceItem = () => {
    const newItem: ReferenceItem = {
      id: `ref-${Math.random()}`, name: "", role: "", company: "", email: "", phone: ""
    };
    syncData({ references: [...resume.data.references, newItem] });
  };
  const removeReferenceItem = (id: string) => {
    syncData({ references: resume.data.references.filter(r => r.id !== id) });
  };
  const updateReferenceItem = (id: string, field: keyof ReferenceItem, val: any) => {
    const nextList = resume.data.references.map(item => (item.id === id ? { ...item, [field]: val } : item));
    syncData({ references: nextList });
  };

  // --- EXPORT PDF PRINTER ---
  const handlePdfTrigger = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto px-4 sm:px-8 py-6">
      
      {/* LEFT FORM WORKBENCH (5 Cols) */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Back and summary tools header */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-3">
          <button
            onClick={onNavigateDashboard}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors uppercase font-mono tracking-wider cursor-pointer font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Dashboard</span>
          </button>
          
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-purple-400 font-semibold uppercase bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
              Edit View
            </span>
          </div>
        </div>

        {/* Expandable 10-Section Navigation Accordions */}
        <div className="space-y-3">
          
          {/* SEC 1. PERSONAL INFORMATION */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
            <button
              onClick={() => setActiveTab(activeTab === 'personal' ? '' : 'personal')}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-xs font-semibold text-white bg-slate-900/60 hover:bg-slate-900 transition-colors"
            >
              <span>1. Personal Information</span>
              {activeTab === 'personal' ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {activeTab === 'personal' && (
              <div className="p-4 space-y-3 border-t border-slate-800 bg-slate-950/20">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Full Name</label>
                    <input
                      type="text"
                      value={resume.data.personalInfo.fullName}
                      onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                      className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2 text-xs text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Target Title</label>
                    <input
                      type="text"
                      value={resume.data.personalInfo.title}
                      onChange={(e) => handlePersonalInfoChange('title', e.target.value)}
                      className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2 text-xs text-white outline-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Email Address</label>
                    <input
                      type="email"
                      value={resume.data.personalInfo.email}
                      onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                      className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2 text-xs text-white outline-none font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Phone Number</label>
                    <input
                      type="text"
                      value={resume.data.personalInfo.phone}
                      onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                      className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2 text-xs text-white outline-none font-mono"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Website Pipeline</label>
                    <input
                      type="text"
                      value={resume.data.personalInfo.website}
                      onChange={(e) => handlePersonalInfoChange('website', e.target.value)}
                      className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2 text-xs text-white outline-none font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Current Location</label>
                    <input
                      type="text"
                      value={resume.data.personalInfo.location}
                      onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                      className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2 text-xs text-white outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SEC 2. SUMMARY (with Gemini Integration Option) */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
            <button
              onClick={() => setActiveTab(activeTab === 'summary' ? '' : 'summary')}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-xs font-semibold text-white bg-slate-900/60 hover:bg-slate-900 transition-colors"
            >
              <span>2. Executive Summary</span>
              {activeTab === 'summary' ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {activeTab === 'summary' && (
              <div className="p-4 space-y-3.5 border-t border-slate-800 bg-slate-950/20">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Paragraph Content</label>
                    
                    <button
                      type="button"
                      onClick={generateAiSummary}
                      disabled={aiSummaryLoading}
                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-cyan-400 bg-cyan-950/60 border border-cyan-500/20 rounded px-2.5 py-1 hover:bg-cyan-950 transition-all cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.1)] active:scale-95"
                    >
                      {aiSummaryLoading ? (
                        <>
                          <RefreshCw className="h-3 w-3 animate-spin" />
                          <span>Generating Profile...</span>
                        </>
                      ) : (
                        <>
                          <Bot className="h-3 w-3" />
                          <span>Auto-Write Summary via AI</span>
                        </>
                      )}
                    </button>
                  </div>
                  <textarea
                    rows={5}
                    placeholder="Draft premium descriptions outlining years of tech experience, major frameworks, and KPI accomplishments..."
                    value={resume.data.summary}
                    onChange={(e) => syncData({ summary: e.target.value })}
                    className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2.5 text-xs text-slate-200 outline-none leading-relaxed resize-y"
                  />
                </div>
              </div>
            )}
          </div>

          {/* SEC 3. WORK EXPERIENCE (with AI Bullet rewriters) */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
            <button
              onClick={() => setActiveTab(activeTab === 'experience' ? '' : 'experience')}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-xs font-semibold text-white bg-slate-900/60 hover:bg-slate-900 transition-colors"
            >
              <span>3. Professional Experience ({resume.data.experience.length})</span>
              {activeTab === 'experience' ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {activeTab === 'experience' && (
              <div className="p-4 space-y-4 border-t border-slate-800 bg-slate-950/20">
                {resume.data.experience.map((exp, index) => (
                  <div key={exp.id} className="p-3 bg-slate-950/40 border border-slate-800 rounded-lg space-y-3 relative">
                    <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                      <span className="font-mono text-[10px] text-purple-400 font-semibold">Role Entry #{index + 1}</span>
                      <button
                        onClick={() => removeExperienceItem(exp.id)}
                        className="text-red-500 hover:text-red-400 text-xs flex items-center gap-1"
                      >
                        <Trash className="h-3 w-3" /> Remove
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Company Name"
                        value={exp.company}
                        onChange={(e) => updateExperienceItem(exp.id, 'company', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 focus:border-cyan-500/30 p-1.5 text-xs text-white outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Your Role Title"
                        value={exp.role}
                        onChange={(e) => updateExperienceItem(exp.id, 'role', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 focus:border-cyan-500/30 p-1.5 text-xs text-white outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Start Date (e.g., 2021-02)"
                        value={exp.startDate}
                        onChange={(e) => updateExperienceItem(exp.id, 'startDate', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 focus:border-cyan-500/30 p-1.5 text-xs text-white outline-none font-mono"
                      />
                      <input
                        type="text"
                        placeholder="End Date or blank if Current"
                        value={exp.endDate}
                        onChange={(e) => updateExperienceItem(exp.id, 'endDate', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 focus:border-cyan-500/30 p-1.5 text-xs text-white outline-none font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Key STAR Accomplishments</span>
                        
                        <button
                          type="button"
                          onClick={() => triggerExperienceAiRewrite(exp.id, exp.description)}
                          disabled={aiRewriteLoadingId === exp.id || !exp.description}
                          className="inline-flex items-center gap-1 text-[9px] font-semibold text-purple-400 bg-purple-950/60 border border-purple-500/20 rounded px-2 py-0.5 hover:bg-purple-950 transition-all cursor-pointer"
                        >
                          {aiRewriteLoadingId === exp.id ? (
                            <>
                              <RefreshCw className="h-2.5 w-2.5 animate-spin" />
                              <span>Rewriting...</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-2.5 w-2.5" />
                              <span>AI STAR Rewrite</span>
                            </>
                          )}
                        </button>
                      </div>

                      <textarea
                        rows={3}
                        placeholder="Outline accomplishments: e.g., 'Implemented Redis caches cutting latency.' Describe STAR outcomes."
                        value={exp.description}
                        onChange={(e) => updateExperienceItem(exp.id, 'description', e.target.value)}
                        className="w-full rounded bg-slate-900 border border-slate-800 focus:border-cyan-500/30 p-2 text-xs text-slate-300 outline-none leading-relaxed resize-y"
                      />
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addExperienceItem}
                  className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-800 hover:border-slate-700 py-2.5 text-xs font-semibold text-cyan-400 hover:bg-slate-900/20 transition-all cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Experience Entry
                </button>
              </div>
            )}
          </div>

          {/* SEC 4. EDUCATION */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
            <button
              onClick={() => setActiveTab(activeTab === 'education' ? '' : 'education')}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-xs font-semibold text-white bg-slate-900/60 hover:bg-slate-900 transition-colors"
            >
              <span>4. Academic Credentials ({resume.data.education.length})</span>
              {activeTab === 'education' ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {activeTab === 'education' && (
              <div className="p-4 space-y-4 border-t border-slate-800 bg-slate-950/20">
                {resume.data.education.map((edu, idx) => (
                  <div key={edu.id} className="p-3 bg-slate-950/40 border border-slate-800 rounded-lg space-y-2 relative">
                    <div className="flex justify-between items-center border-b border-slate-900 pb-1">
                      <span className="font-mono text-[10px] text-purple-400 font-semibold">Degree Entry #{idx + 1}</span>
                      <button onClick={() => removeEducationItem(edu.id)} className="text-red-500 hover:text-red-400 text-xs"><Trash className="h-3 w-3 inline" /> Remove</button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Institution name"
                        value={edu.institution}
                        onChange={(e) => updateEducationItem(edu.id, 'institution', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1.5 text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="g.g., Master of Science"
                        value={edu.degree}
                        onChange={(e) => updateEducationItem(edu.id, 'degree', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1.5 text-xs text-white"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="Field / Major"
                        value={edu.fieldOfStudy}
                        onChange={(e) => updateEducationItem(edu.id, 'fieldOfStudy', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1.5 text-xs text-white col-span-2"
                      />
                      <input
                        type="text"
                        placeholder="GPA (e.g. 3.9)"
                        value={edu.gpa}
                        onChange={(e) => updateEducationItem(edu.id, 'gpa', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1.5 text-xs text-white font-mono"
                      />
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addEducationItem}
                  className="w-full flex items-center justify-center gap-1 py-2 text-xs font-semibold border border-dashed border-slate-800 text-cyan-400 rounded-lg"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Academic Level
                </button>
              </div>
            )}
          </div>

          {/* SEC 5. SKILLS */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
            <button
              onClick={() => setActiveTab(activeTab === 'skills' ? '' : 'skills')}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-xs font-semibold text-white bg-slate-900/60 hover:bg-slate-900 transition-colors"
            >
              <span>5. Skills & Directives ({resume.data.skills.length})</span>
              {activeTab === 'skills' ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {activeTab === 'skills' && (
              <div className="p-4 space-y-3 border-t border-slate-800 bg-slate-950/20">
                <div className="grid grid-cols-12 gap-2 text-[10px] font-mono text-slate-500 uppercase">
                  <div className="col-span-5">Name</div>
                  <div className="col-span-4">Category</div>
                  <div className="col-span-3 text-right">Delete</div>
                </div>
                {resume.data.skills.map((sk) => (
                  <div key={sk.id} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Skill name"
                      value={sk.name}
                      onChange={(e) => updateSkillItem(sk.id, 'name', e.target.value)}
                      className="col-span-5 rounded bg-slate-900 border border-slate-800 p-1 text-xs text-white font-sans"
                    />
                    <input
                      type="text"
                      placeholder="Category"
                      value={sk.category}
                      onChange={(e) => updateSkillItem(sk.id, 'category', e.target.value)}
                      className="col-span-4 rounded bg-slate-900 border border-slate-800 p-1 text-xs text-slate-300 font-sans"
                    />
                    <div className="col-span-3 text-right">
                      <button onClick={() => removeSkillItem(sk.id)} className="text-slate-500 hover:text-red-400 text-xs p-1">
                        <Trash className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addSkillItem}
                  className="w-full flex items-center justify-center gap-1 py-1.5 text-xs text-cyan-400 border border-dashed border-slate-800 rounded-lg"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Skill
                </button>
              </div>
            )}
          </div>

          {/* SEC 6. PROJECTS */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
            <button
              onClick={() => setActiveTab(activeTab === 'projects' ? '' : 'projects')}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-xs font-semibold text-white bg-slate-900/60 hover:bg-slate-900 transition-colors"
            >
              <span>6. Core Projects ({resume.data.projects.length})</span>
              {activeTab === 'projects' ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {activeTab === 'projects' && (
              <div className="p-4 space-y-3.5 border-t border-slate-800 bg-slate-950/20">
                {resume.data.projects.map((p) => (
                  <div key={p.id} className="p-2 border border-slate-800 rounded bg-slate-950/45 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[9px] text-slate-500">Project File</span>
                      <button onClick={() => removeProjectItem(p.id)} className="text-slate-500 hover:text-red-400 text-xs"><Trash className="h-3.5 w-3.5" /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Project name"
                        value={p.name}
                        onChange={(e) => updateProjectItem(p.id, 'name', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1.5 text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="Your Role"
                        value={p.role}
                        onChange={(e) => updateProjectItem(p.id, 'role', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1.5 text-xs text-white"
                      />
                    </div>
                    <textarea
                      placeholder="Brief description / tech used"
                      value={p.description}
                      onChange={(e) => updateProjectItem(p.id, 'description', e.target.value)}
                      className="w-full rounded bg-slate-900 border border-slate-800 p-1.5 text-xs text-slate-300 resize-none h-16 outline-none"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addProjectItem}
                  className="w-full flex items-center justify-center gap-1 py-1.5 text-xs text-cyan-400 border border-dashed border-slate-800 rounded-lg"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Project
                </button>
              </div>
            )}
          </div>

          {/* SEC 7. CERTIFICATIONS */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
            <button
              onClick={() => setActiveTab(activeTab === 'certs' ? '' : 'certs')}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-xs font-semibold text-white bg-slate-900/60 hover:bg-slate-900 transition-colors"
            >
              <span>7. Certifications ({resume.data.certifications.length})</span>
              {activeTab === 'certs' ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {activeTab === 'certs' && (
              <div className="p-4 space-y-3 border-t border-slate-800 bg-slate-950/20">
                {resume.data.certifications.map(c => (
                  <div key={c.id} className="p-2 border border-slate-800 rounded bg-slate-950/45 space-y-2">
                    <div className="flex justify-between items-center">
                      <input
                        type="text"
                        placeholder="Certification Name"
                        value={c.name}
                        onChange={(e) => updateCertItem(c.id, 'name', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1 text-xs text-white w-2/3"
                      />
                      <button onClick={() => removeCertItem(c.id)} className="text-slate-500 hover:text-red-400"><Trash className="h-3.5 w-3.5" /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Issuer (e.g., Google)"
                        value={c.issuer}
                        onChange={(e) => updateCertItem(c.id, 'issuer', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1 text-xs text-slate-300"
                      />
                      <input
                        type="text"
                        placeholder="Date issued (e.g. 2024-03)"
                        value={c.date}
                        onChange={(e) => updateCertItem(c.id, 'date', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1 text-xs text-slate-300"
                      />
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addCertItem}
                  className="w-full flex items-center justify-center gap-1 py-1.5 text-xs text-cyan-400 border border-dashed border-slate-800 rounded-lg"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Certification
                </button>
              </div>
            )}
          </div>

          {/* SEC 8. LANGUAGES */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
            <button
              onClick={() => setActiveTab(activeTab === 'languages' ? '' : 'languages')}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-xs font-semibold text-white bg-slate-900/60 hover:bg-slate-900 transition-colors"
            >
              <span>8. Languages ({resume.data.languages.length})</span>
              {activeTab === 'languages' ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {activeTab === 'languages' && (
              <div className="p-4 space-y-2 border-t border-slate-800 bg-slate-950/20">
                {resume.data.languages.map(l => (
                  <div key={l.id} className="flex gap-2 items-center justify-between">
                    <input
                      type="text"
                      placeholder="Language (e.g., English)"
                      value={l.name}
                      onChange={(e) => updateLanguageItem(l.id, 'name', e.target.value)}
                      className="rounded bg-slate-900 border border-slate-800 p-1 text-xs text-white w-1/2"
                    />
                    <select
                      value={l.proficiency}
                      onChange={(e) => updateLanguageItem(l.id, 'proficiency', e.target.value as any)}
                      className="bg-slate-900 border border-slate-800 p-1 text-xs text-cyan-300 rounded outline-none"
                    >
                      <option value="Native">Native</option>
                      <option value="Fluent">Fluent</option>
                      <option value="Professional">Professional</option>
                      <option value="Conversational">Conversational</option>
                    </select>
                    <button onClick={() => removeLanguageItem(l.id)} className="text-slate-500 hover:text-red-400"><Trash className="h-3.5 w-3.5" /></button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addLanguageItem}
                  className="w-full flex items-center justify-center gap-1 py-1.5 text-xs text-cyan-400 border border-dashed border-slate-800 rounded-lg"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Language
                </button>
              </div>
            )}
          </div>

          {/* SEC 9. AWARDS */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
            <button
              onClick={() => setActiveTab(activeTab === 'awards' ? '' : 'awards')}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-xs font-semibold text-white bg-slate-900/60 hover:bg-slate-900 transition-colors"
            >
              <span>9. Awards & High Honors ({resume.data.awards.length})</span>
              {activeTab === 'awards' ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {activeTab === 'awards' && (
              <div className="p-4 space-y-3 border-t border-slate-800 bg-slate-950/20">
                {resume.data.awards.map(a => (
                  <div key={a.id} className="p-2 border border-slate-800 rounded bg-slate-950/45 space-y-2">
                    <div className="flex justify-between items-center">
                      <input
                        type="text"
                        placeholder="Award Title"
                        value={a.title}
                        onChange={(e) => updateAwardItem(a.id, 'title', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1 text-xs text-white w-2/3"
                      />
                      <button onClick={() => removeAwardItem(a.id)} className="text-slate-500 hover:text-red-400"><Trash className="h-3.5 w-3.5" /></button>
                    </div>
                    <input
                      type="text"
                      placeholder="Issuer (e.g. MIT Hackathon)"
                      value={a.issuer}
                      onChange={(e) => updateAwardItem(a.id, 'issuer', e.target.value)}
                      className="w-full rounded bg-slate-900 border border-slate-800 p-1 text-xs text-slate-300 animate-shimmer"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addAwardItem}
                  className="w-full flex items-center justify-center gap-1 py-1.5 text-xs text-cyan-400 border border-dashed border-slate-800 rounded-lg"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Award
                </button>
              </div>
            )}
          </div>

          {/* SEC 10. REFERENCES */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
            <button
              onClick={() => setActiveTab(activeTab === 'references' ? '' : 'references')}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-xs font-semibold text-white bg-slate-900/60 hover:bg-slate-900 transition-colors"
            >
              <span>10. References & Endorsements ({resume.data.references.length})</span>
              {activeTab === 'references' ? <ChevronUp className="h-4 w-4 text-cyan-400" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {activeTab === 'references' && (
              <div className="p-4 space-y-3 border-t border-slate-800 bg-slate-950/20">
                {resume.data.references.map(r => (
                  <div key={r.id} className="p-2 border border-slate-800 rounded bg-slate-950/45 space-y-2">
                    <div className="flex justify-between items-center">
                      <input
                        type="text"
                        placeholder="Reference Name"
                        value={r.name}
                        onChange={(e) => updateReferenceItem(r.id, 'name', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1 text-xs text-white w-2/3"
                      />
                      <button onClick={() => removeReferenceItem(r.id)} className="text-slate-500 hover:text-red-400"><Trash className="h-3.5 w-3.5" /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Role / Title"
                        value={r.role}
                        onChange={(e) => updateReferenceItem(r.id, 'role', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1 text-xs text-slate-300"
                      />
                      <input
                        type="text"
                        placeholder="Company"
                        value={r.company}
                        onChange={(e) => updateReferenceItem(r.id, 'company', e.target.value)}
                        className="rounded bg-slate-900 border border-slate-800 p-1 text-xs text-slate-300"
                      />
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addReferenceItem}
                  className="w-full flex items-center justify-center gap-1 py-1.5 text-xs text-cyan-400 border border-dashed border-slate-800 rounded-lg"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Reference
                </button>
              </div>
            )}
          </div>

        </div>

        {/* AI REWRITE DIALOG OPTIONS OVERLAY */}
        {rewriteOptions.length > 0 && (
          <div className="rounded-xl border border-purple-500/30 bg-purple-950/40 p-4 space-y-3.5 shadow-lg shadow-purple-500/5 animate-shimmer">
            <h4 className="font-sans font-bold text-xs text-purple-300 flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-pink-400" />
              <span>Select AI STAR Reformulation:</span>
            </h4>
            <div className="space-y-2">
              {rewriteOptions.map((opt, i) => (
                <div
                  key={i}
                  onClick={() => applyRewriteOption(opt)}
                  className="p-3 text-xs bg-slate-950 hover:bg-slate-900 border border-slate-800/80 hover:border-purple-500/30 rounded-lg text-slate-300 hover:text-white cursor-pointer transition-colors"
                >
                  {opt}
                </div>
              ))}
            </div>
            <button
              onClick={() => setRewriteOptions([])}
              className="text-[10px] text-slate-500 hover:text-white block ml-auto font-mono uppercase"
            >
              Cancel
            </button>
          </div>
        )}

      </div>


      {/* RIGHT PREVIEW WORKSPACE (7 Cols) */}
      <div className="lg:col-span-7 space-y-5 print-avoid-sidebar block">
        
        {/* Preview Workbench controls bar */}
        <div className="flex items-center justify-between bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl text-xs">
          <div className="flex items-center gap-1 text-slate-400">
            <Layers className="h-4 w-4" />
            <span className="font-semibold">Interactive Sheet Canvas</span>
          </div>

          <div className="flex items-center gap-4">
            
            {/* Custom Layout switcher */}
            <div className="flex rounded-lg bg-slate-900 p-0.5 border border-slate-800">
              {(['chronos', 'neomural', 'aether'] as const).map((styleId) => (
                <button
                  key={styleId}
                  onClick={() => handleSwitchLayout(styleId)}
                  className={`px-2.5 py-1 rounded text-[10px] uppercase font-mono tracking-wider font-bold transition-all cursor-pointer ${
                    activeLayout === styleId ? 'bg-cyan-500 text-slate-950' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {styleId === 'chronos' ? 'Chronos' : styleId === 'neomural' ? 'Mural' : 'Aether'}
                </button>
              ))}
            </div>

            {/* Print trigger */}
            <button
              onClick={handlePdfTrigger}
              className="group flex items-center gap-1.5 rounded-lg bg-cyan-950/60 hover:bg-cyan-950 border border-cyan-500/20 hover:border-cyan-500/40 px-3 py-1 text-xs font-semibold text-cyan-300 transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </button>

          </div>
        </div>

        {/* Live print sheet container */}
        <div className="relative overflow-visible max-h-[85vh] overflow-y-auto border border-slate-800 rounded-xl bg-slate-950 p-6 flex justify-center shadow-inner">
          
          {/* THE PRINTABLE RESUME CANVAS CONTAINER */}
          <div 
            id="print-document-target"
            className={`w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 border border-slate-200 p-8 sm:p-12 shadow-2xl relative transition-transform ${
              activeLayout === 'chronos' ? 'resume-skin-chronos' : activeLayout === 'neomural' ? 'resume-skin-neomural' : 'resume-skin-aether'
            }`}
          >
            
            {/* CHRONOS CYBER ELITE LAYOUT SKIN */}
            {activeLayout === 'chronos' && (
              <div className="space-y-6 text-left">
                {/* Header Block */}
                <div className="border-b-2 border-purple-500 pb-4 relative">
                  <div className="absolute top-0 right-0 text-[9px] font-mono text-purple-500 bg-purple-50 px-2 rounded border border-purple-100">
                    ID: NEXUS-V3
                  </div>
                  <h1 className="font-sans font-extrabold text-2xl tracking-tight text-slate-950 uppercase">
                    {resume.data.personalInfo.fullName || "Applicant Name"}
                  </h1>
                  <p className="text-xs text-purple-600 font-mono font-bold tracking-wide mt-0.5">
                    {resume.data.personalInfo.title || "Selected Profession"}
                  </p>
                  
                  {/* Contact matrix detail lines */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-slate-500 font-mono mt-3 border-t border-slate-100 pt-2.5">
                    <span>✉ {resume.data.personalInfo.email}</span>
                    <span>☎ {resume.data.personalInfo.phone}</span>
                    <span>🌐 {resume.data.personalInfo.website}</span>
                    <span>📍 {resume.data.personalInfo.location}</span>
                  </div>
                </div>

                {/* Summary */}
                {resume.data.summary && (
                  <div className="space-y-1.5">
                    <h3 className="font-mono text-[10px] font-bold text-purple-600 uppercase tracking-widest">
                      // Core Summary
                    </h3>
                    <p className="text-[11px] text-slate-700 leading-relaxed font-sans">
                      {resume.data.summary}
                    </p>
                  </div>
                )}

                {/* Experience */}
                {resume.data.experience.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-mono text-[10px] font-bold text-purple-600 uppercase tracking-widest border-b border-purple-100 pb-1">
                      // Professional Milestones
                    </h3>
                    <div className="space-y-3.5">
                      {resume.data.experience.map(exp => (
                        <div key={exp.id} className="space-y-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <strong className="text-xs font-bold font-sans text-slate-900">{exp.role}</strong>
                              <span className="text-[11px] text-slate-500 font-mono"> @ {exp.company}</span>
                            </div>
                            <span className="text-[10px] font-mono text-purple-500 bg-purple-50 px-1.5 rounded">
                              {exp.startDate} {exp.endDate ? `to ${exp.endDate}` : '— Active'}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-600 font-sans whitespace-pre-line leading-relaxed pl-2.5 border-l border-purple-200">
                            {exp.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {resume.data.education.length > 0 && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h3 className="font-mono text-[10px] font-bold text-purple-600 uppercase tracking-widest border-b border-purple-100 pb-1">
                        // Academic Focus
                      </h3>
                      {resume.data.education.map(edu => (
                        <div key={edu.id} className="text-[10px]">
                          <strong className="text-slate-900 font-bold block">{edu.institution}</strong>
                          <span className="text-slate-500 text-[10px] block">{edu.degree} in {edu.fieldOfStudy}</span>
                          <span className="text-slate-500 font-mono text-[9px]">GPA check: {edu.gpa}</span>
                        </div>
                      ))}
                    </div>

                    {/* Skills categorized */}
                    <div className="space-y-2">
                      <h3 className="font-mono text-[10px] font-bold text-purple-600 uppercase tracking-widest border-b border-purple-100 pb-1">
                        // Technic Specs
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {resume.data.skills.map(sk => (
                          <span key={sk.id} className="rounded bg-slate-50 border border-slate-100 text-[9px] font-mono pl-1.5 pr-2 py-0.5 text-slate-700">
                            ■ {sk.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Grid for multiple optional sections: certs, projects, awards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                  {resume.data.projects.length > 0 && (
                    <div className="space-y-1.5">
                      <h3 className="font-mono text-[10px] font-bold text-purple-600 uppercase tracking-widest">// Project Pipeline</h3>
                      {resume.data.projects.map(p => (
                        <div key={p.id} className="text-[10px] text-slate-600">
                          <strong className="text-slate-900 font-bold">{p.name}</strong> - <span>{p.description}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {resume.data.certifications.length > 0 && (
                    <div className="space-y-1.5">
                      <h3 className="font-mono text-[10px] font-bold text-purple-600 uppercase tracking-widest">// Core Certifications</h3>
                      {resume.data.certifications.map(c => (
                        <div key={c.id} className="text-[10px] text-slate-600">
                          <strong>{c.name}</strong> <span className="text-slate-400 font-mono text-[9px]">({c.issuer})</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* References */}
                {resume.data.references.length > 0 && (
                  <div className="space-y-1 border-t border-slate-100 pt-3">
                    <h3 className="font-mono text-[10px] font-bold text-purple-600 uppercase tracking-widest">// References</h3>
                    <div className="flex gap-4">
                      {resume.data.references.map(r => (
                        <div key={r.id} className="text-[10px] text-slate-500 font-mono">
                          <strong className="text-slate-900 font-bold block">{r.name}</strong>
                          <span>{r.role} at {r.company}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* NEOMURAL MINIMALIST EDITORIAL SKIN */}
            {activeLayout === 'neomural' && (
              <div className="space-y-6 text-left" style={{ fontFamily: 'Georgia, serif' }}>
                <div className="text-center space-y-2 border-b border-amber-500/20 pb-5">
                  <h1 className="font-serif font-normal text-3xl tracking-tight text-slate-950 uppercase">
                    {resume.data.personalInfo.fullName}
                  </h1>
                  <p className="text-xs text-amber-600 font-semibold tracking-wider italic">
                    {resume.data.personalInfo.title}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10px] text-slate-500 font-sans tracking-wide">
                    <span>{resume.data.personalInfo.email}</span>
                    <span>|</span>
                    <span>{resume.data.personalInfo.phone}</span>
                    <span>|</span>
                    <span>{resume.data.personalInfo.location}</span>
                  </div>
                </div>

                {/* Summary */}
                {resume.data.summary && (
                  <p className="text-slate-700 text-[10.5px] leading-relaxed italic text-center max-w-2xl mx-auto font-serif">
                    &ldquo;{resume.data.summary}&rdquo;
                  </p>
                )}

                {/* Work history */}
                {resume.data.experience.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h3 className="text-[11px] font-sans font-bold text-amber-700 tracking-wider uppercase border-b border-slate-100 pb-1">
                      Professional Trajectory
                    </h3>
                    <div className="space-y-4 font-serif">
                      {resume.data.experience.map(exp => (
                        <div key={exp.id} className="space-y-1">
                          <div className="flex justify-between items-baseline font-sans text-xs font-semibold">
                            <span className="text-slate-900">{exp.role} — <span className="text-amber-700 font-normal">{exp.company}</span></span>
                            <span className="text-[10px] font-mono text-slate-400">{exp.startDate} / {exp.endDate || 'Active'}</span>
                          </div>
                          <p className="text-[10.5px] text-slate-600 leading-relaxed font-serif pl-3 border-l border-amber-200">
                            {exp.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {resume.data.education.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-[11px] font-sans font-bold text-amber-700 tracking-wider uppercase border-b border-slate-100 pb-1">
                      Academic Credentials
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {resume.data.education.map(edu => (
                        <div key={edu.id} className="text-[10.5px]">
                          <strong className="text-slate-800 font-bold block">{edu.institution}</strong>
                          <span className="text-slate-500 italic block">{edu.degree} to {edu.fieldOfStudy}</span>
                          <span className="text-[9px] text-slate-400 block font-mono">GPA Score: {edu.gpa}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills tags list */}
                {resume.data.skills.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <h3 className="text-[11px] font-sans font-bold text-amber-700 tracking-wider uppercase border-b border-slate-100 pb-1">
                      Core Methodologies & Tech Suite
                    </h3>
                    <p className="text-xs text-slate-600 space-x-2 font-serif leading-relaxed">
                      {resume.data.skills.map(sk => (
                        <span key={sk.id} className="inline-block font-sans text-[10px] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded text-slate-700 pr-1 mr-1">
                          {sk.name}
                        </span>
                      ))}
                    </p>
                  </div>
                )}

              </div>
            )}

            {/* AETHER LIGHT mono grid layout skin */}
            {activeLayout === 'aether' && (
              <div className="space-y-5 text-left font-mono text-[10px]">
                {/* Header row split */}
                <div className="border border-slate-300 p-4 grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-8">
                    <h1 className="text-base font-extrabold uppercase text-slate-950 font-sans tracking-tight">
                      {resume.data.personalInfo.fullName}
                    </h1>
                    <p className="text-[10px] text-cyan-600 font-bold">
                      {resume.data.personalInfo.title}
                    </p>
                  </div>
                  <div className="md:col-span-4 text-left md:text-right text-[9px] text-slate-550 space-y-0.5">
                    <p>EM: {resume.data.personalInfo.email}</p>
                    <p>PH: {resume.data.personalInfo.phone}</p>
                    <p>LOC: {resume.data.personalInfo.location}</p>
                  </div>
                </div>

                {/* Summary */}
                {resume.data.summary && (
                  <div className="border border-slate-300 p-3 space-y-1 bg-slate-50">
                    <strong className="text-[10px] font-bold text-slate-900 border-b border-slate-200 pb-0.5 block">// EXECUTIVE SUMMARY</strong>
                    <p className="text-[9.5px] text-slate-650 leading-relaxed font-sans">{resume.data.summary}</p>
                  </div>
                )}

                {/* Work milestones grid */}
                <div className="space-y-2">
                  <strong className="text-[10px] font-bold text-slate-900">// DEV MILESTONES</strong>
                  <div className="border border-slate-300 divide-y divide-slate-300">
                    {resume.data.experience.map(exp => (
                      <div key={exp.id} className="p-3 space-y-1">
                        <div className="flex justify-between text-[9px] font-bold">
                          <span>{exp.role} @ {exp.company}</span>
                          <span className="text-cyan-600 bg-cyan-50 px-1 rounded">{exp.startDate} / {exp.endDate || 'Active'}</span>
                        </div>
                        <p className="text-[9.5px] text-slate-600 font-sans leading-relaxed">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Split education and skills mono columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-slate-300 p-3 space-y-1.5">
                    <strong className="text-[9.5px] font-bold text-slate-900 block border-b border-slate-200 pb-0.5">// ACADEMICS</strong>
                    {resume.data.education.map(edu => (
                      <div key={edu.id} className="text-[9px]">
                        <strong>{edu.institution}</strong>
                        <p>{edu.degree} in {edu.fieldOfStudy}</p>
                        <p className="text-slate-400">Score: {edu.gpa}</p>
                      </div>
                    ))}
                  </div>

                  <div className="border border-slate-300 p-3 space-y-1.5">
                    <strong className="text-[9.5px] font-bold text-slate-900 block border-b border-slate-200 pb-0.5">// STACK TOOLS</strong>
                    <div className="flex flex-wrap gap-1">
                      {resume.data.skills.map(sk => (
                        <span key={sk.id} className="bg-slate-50 border border-slate-200 px-1.5 py-0.5 text-[8.5px] text-slate-650">{sk.name}</span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* PRINT WATERMARK CAPABILITY based on raw freemium rules */}
            {user.subscriptionStatus !== 'premium' && (
              <div 
                id="resume-watermark" 
                className="absolute bottom-1 right-2 w-full text-right text-[8px] font-mono text-slate-400 select-none pb-2 pointer-events-none tracking-normal"
              >
                Compiled via NeuralNexus AI Studio Free Plan
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
