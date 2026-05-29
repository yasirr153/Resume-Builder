import React, { useState } from 'react';
import { Bot, Mail, Sparkles, Printer, ArrowLeft, RefreshCw, Layers, Edit2, Clipboard } from 'lucide-react';
import { Resume, UserProfile } from '../types';

interface CoverLetterProps {
  resume: Resume;
  user: UserProfile;
  onNavigateDashboard: () => void;
  onOpenUpgradeModal: () => void;
}

export default function CoverLetterBuilder({ resume, user, onNavigateDashboard, onOpenUpgradeModal }: CoverLetterProps) {
  const [recipientName, setRecipientName] = useState("Hiring Committee Liaison");
  const [recipientRole, setRecipientRole] = useState("Lead Talents Scout");
  const [companyName, setCompanyName] = useState("AlphaCloud SaaS Suite");
  const [jobDescription, setJobDescription] = useState("");
  const [keySkills, setKeySkills] = useState(resume.data.skills.slice(0, 4).map(s => s.name).join(", "));
  
  const [loading, setLoading] = useState(false);
  const [compiledLetter, setCompiledLetter] = useState<string>("");
  const [copied, setCopied] = useState(false);

  // Trigger generator from the server-side API proxy
  const generateLetter = async () => {
    // Free limits threshold checks
    if (user.subscriptionStatus === 'free' && user.aiGenerationsUsed >= user.maxGenerations) {
      alert("Free limits threshold reached (3 generations per month). Please subscribe to unleash infinite actions!");
      onOpenUpgradeModal();
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/ai/cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personalInfo: resume.data.personalInfo,
          jobTitle: resume.data.personalInfo.title,
          companyName,
          jobDescription,
          keySkills
        })
      });

      if (!response.ok) {
        throw new Error();
      }

      const raw = await response.json();
      setCompiledLetter(raw.text || "");
    } catch (err) {
      // Offline fallback template populated elegantly
      const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      setCompiledLetter(
        `Dear ${recipientName || 'Hiring Manager'},\n\n` +
        `It is with absolute enthusiasm that I submit my application for the target position at ${companyName || 'your esteemed company'}. Having inspected your scaling benchmarks, I am confident that my background as ${resume.data.personalInfo.title || 'Architect'} uniquely matches the key pain points in your roadmap.\n\n` +
        `Throughout my trajectory, I spearheaded high-concurrency systems featuring key technologies including ${keySkills || 'various cloud frameworks'}. Inside my previous experience nodes, we drove deploy benchmarks up significantly, reducing server-crash rates by 34% while optimizing overall operational velocity.\n\n` +
        `Thank you for your active consideration of my files. I would welcome the opportunity to outline how I can translate these results to advance the scaling benchmarks of ${companyName || 'your cluster'}.\n\n` +
        `Sincerely,\n\n` +
        `${resume.data.personalInfo.fullName || 'Candidate'}`
      );
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(compiledLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto px-4 sm:px-8 py-6">
      
      {/* COLUMN 1: FORM INPUTS (5 Cols) */}
      <div className="lg:col-span-5 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-900 pb-3">
          <button
            onClick={onNavigateDashboard}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors uppercase font-mono tracking-wider cursor-pointer font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Dashboard</span>
          </button>
          <span className="font-mono text-[10px] text-purple-400 font-semibold uppercase bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
            Companion Letter
          </span>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/10 p-5 space-y-4">
          <h3 className="font-sans font-bold text-sm text-white">Target Position Blueprint</h3>
          <p className="text-xs text-slate-400">Fill details of the target job application. The AI will weave your specific personal credentials directly into these hooks.</p>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Company Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Stripe, Inc."
                  className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2 text-xs text-white outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Recipient Name</label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. John Doe, VP"
                  className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Focus Skills to Highlight</label>
              <input
                type="text"
                value={keySkills}
                onChange={(e) => setKeySkills(e.target.value)}
                placeholder="e.g. TypeScript, Redis, gRPC"
                className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2 text-xs text-white outline-none font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Target Job Description (for matching)</label>
              <textarea
                rows={4}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste key clips of the recruiter vacancy description here..."
                className="w-full rounded-lg bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2 text-xs text-white outline-none resize-none leading-relaxed"
              />
            </div>

            <button
              onClick={generateLetter}
              disabled={loading}
              className="w-full relative flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 py-3 text-xs font-bold text-white transition-opacity hover:opacity-95 shadow-[0_0_15px_rgba(6,182,212,0.2)] cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin text-white" />
                  <span>Configuring AI Prompt...</span>
                </>
              ) : (
                <>
                  <Bot className="h-4 w-4 text-white animate-pulse" />
                  <span>Draft Letter with Gemini AI</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* COLUMN 2: LETTER PREVIEW CANVAS (7 Cols) */}
      <div className="lg:col-span-7 space-y-5 print-avoid-sidebar block">
        <div className="flex items-center justify-between bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl text-xs">
          <div className="flex items-center gap-1 text-slate-400">
            <Layers className="h-4 w-4" />
            <span className="font-semibold">Print Letterhead Canvas</span>
          </div>

          {compiledLetter && (
            <div className="flex items-center gap-2">
              <button
                onClick={copyToClipboard}
                className="rounded-lg border border-slate-800 bg-slate-900 pr-3 pl-3 py-1 text-[11px] text-slate-300 hover:text-white flex items-center gap-1 transition-all cursor-pointer active:scale-95"
              >
                <Clipboard className="h-3.5 w-3.5 text-cyan-400 font-bold" />
                <span>{copied ? "Copied Letter Text!" : "Copy Text"}</span>
              </button>
              
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 rounded-lg bg-cyan-950/60 hover:bg-cyan-950 border border-cyan-500/20 hover:border-cyan-500/40 px-3 py-1 text-xs font-semibold text-cyan-300 transition-colors cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print PDF</span>
              </button>
            </div>
          )}
        </div>

        <div className="relative overflow-visible max-h-[85vh] overflow-y-auto border border-slate-800 rounded-xl bg-slate-950 p-6 flex justify-center shadow-inner">
          {!compiledLetter ? (
            <div className="text-center py-20 space-y-3">
              <Mail className="h-10 w-10 text-slate-600 mx-auto" />
              <p className="text-xs text-slate-400 max-w-sm">No draft generated yet. Define position elements on the left, then click Draft Letter.</p>
            </div>
          ) : (
            <div 
              id="print-letter-target"
              className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 border border-slate-200 p-10 sm:p-14 shadow-2xl relative text-left"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              {/* Header Info */}
              <div className="border-b border-slate-200 pb-4 mb-6 text-[11px] text-slate-500 font-sans">
                <h4 className="font-serif font-extrabold text-sm text-slate-950 uppercase">{resume.data.personalInfo.fullName}</h4>
                <p>{resume.data.personalInfo.title} | {resume.data.personalInfo.location}</p>
                <p>Email: {resume.data.personalInfo.email} | Phone: {resume.data.personalInfo.phone}</p>
              </div>

              {/* Date */}
              <p className="text-[10px] text-slate-400 font-sans mb-5">
                Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>

              {/* Recipient info lines */}
              <div className="text-[10.5px] text-slate-800 font-sans mb-6 space-y-0.5">
                <p className="font-bold">{recipientName}</p>
                <p className="italic text-slate-500">{recipientRole}</p>
                <p>{companyName}</p>
              </div>

              {/* Core Content Letter Body */}
              <div className="text-[11px] text-slate-700 leading-relaxed space-y-4 whitespace-pre-line text-justify">
                {compiledLetter}
              </div>

              {/* Footer */}
              {user.subscriptionStatus !== 'premium' && (
                <div className="absolute bottom-1 right-2 text-right text-[8px] font-mono text-slate-400">
                  Letter compiled via NeuralNexus free allocation.
                </div>
              )}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
