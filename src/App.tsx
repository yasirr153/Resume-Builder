import React, { useState, useEffect } from 'react';
import { Sparkles, X, Check, CreditCard, Award, Zap, Shield, AlertCircle } from 'lucide-react';

import CanvasBackground from './components/CanvasBackground';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import AuthWindow from './components/AuthWindow';
import Dashboard from './components/Dashboard';
import Builder from './components/Builder';
import CoverLetterBuilder from './components/CoverLetterBuilder';

import { Resume, UserProfile } from './types';
import { dummyResume } from './utils/dummyData';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard' | 'builder' | 'letter-builder' | 'login' | 'register'>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState<string>("");
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  
  // Stripe modal specific loading states
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvc, setCardCvc] = useState("492");

  // Load state on startup
  useEffect(() => {
    // 1. Session user retrieval
    const storedUser = localStorage.getItem('nexus_user_profile');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setCurrentView('dashboard'); // take them to dashboard if already logged in!
    }

    // 2. Load resumes list
    const storedResumes = localStorage.getItem('nexus_resumes_collection');
    if (storedResumes) {
      const parsedResumes = JSON.parse(storedResumes);
      setResumes(parsedResumes);
      if (parsedResumes.length > 0) {
        setSelectedResumeId(parsedResumes[0].id);
      }
    } else {
      // Create starting prefilled portfolio instantly so they don't have blank elements
      const targetUserId = storedUser ? JSON.parse(storedUser).id : 'anonymous';
      const initialSeed: Resume = {
        id: "res-seed-99",
        userId: targetUserId,
        title: "Alex Rivera - Cloud Solutions Architect",
        templateId: "chronos",
        data: dummyResume,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setResumes([initialSeed]);
      setSelectedResumeId(initialSeed.id);
      localStorage.setItem('nexus_resumes_collection', JSON.stringify([initialSeed]));
    }
  }, []);

  // Update resumes in both state and localstorage
  const handleUpdateResumes = (nextList: Resume[]) => {
    setResumes(nextList);
    localStorage.setItem('nexus_resumes_collection', JSON.stringify(nextList));
  };

  const handleUpdateOneResume = (updated: Resume) => {
    const list = resumes.map(r => r.id === updated.id ? updated : r);
    handleUpdateResumes(list);
  };

  // Auth session completion hooks
  const handleAuthSuccess = (profile: UserProfile) => {
    setUser(profile);
    // Align user id with current resumes
    const updatedList = resumes.map(r => ({ ...r, userId: profile.id }));
    handleUpdateResumes(updatedList);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('nexus_user_profile');
    setUser(null);
    setCurrentView('landing');
  };

  // Simulate premium payment processing with Stripe modal
  const handleStripePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please authenticate or register first before subscribing.");
      setCurrentView('login');
      setUpgradeModalOpen(false);
      return;
    }

    setPaymentLoading(true);
    setTimeout(() => {
      // Payment successful
      const premiumProfile: UserProfile = {
        ...user,
        subscriptionStatus: 'premium',
        maxGenerations: 9999999
      };
      setUser(premiumProfile);
      localStorage.setItem('nexus_user_profile', JSON.stringify(premiumProfile));
      setPaymentLoading(false);
      setUpgradeModalOpen(false);
      alert(`Stripe Payment Authenticated! Welcome to Pro Space License, ${user.name}!`);
    }, 1500);
  };

  // Switch between views
  const activeResume = resumes.find(r => r.id === selectedResumeId) || resumes[0];

  return (
    <div className="relative min-h-screen text-slate-100 flex flex-col font-sans select-none overflow-x-hidden">
      
      {/* Dynamic cyberpunk 3D matrix background link */}
      <CanvasBackground />

      {/* Primary header bar */}
      <Navbar 
        currentView={currentView}
        onNavigate={(v) => {
          if (v === 'dashboard' && !user) {
            setCurrentView('login');
          } else {
            setCurrentView(v);
          }
        }}
        user={user}
        onLogout={handleLogout}
        onOpenUpgradeModal={() => setUpgradeModalOpen(true)}
      />

      {/* Main viewport router */}
      <main className="flex-1">
        {currentView === 'landing' && (
          <LandingPage 
            onStartBuilding={() => {
              if (user) {
                setCurrentView('dashboard');
              } else {
                setCurrentView('login');
              }
            }}
            onSelectPlan={(plan) => {
              if (plan === 'premium') {
                if (user) {
                  setUpgradeModalOpen(true);
                } else {
                  setCurrentView('login');
                }
              } else {
                if (user) {
                  setCurrentView('dashboard');
                } else {
                  setCurrentView('login');
                }
              }
            }}
          />
        )}

        {(currentView === 'login' || currentView === 'register') && (
          <AuthWindow 
            initialType={currentView === 'login' ? 'login' : 'register'}
            onAuthSuccess={handleAuthSuccess}
            onNavigateLanding={() => setCurrentView('landing')}
          />
        )}

        {currentView === 'dashboard' && user && (
          <Dashboard 
            user={user}
            resumes={resumes}
            onUpdateResumes={handleUpdateResumes}
            onSelectResume={(id) => {
              setSelectedResumeId(id);
            }}
            onNavigateEditor={() => setCurrentView('builder')}
            onNavigateCoverLetter={(id) => {
              setSelectedResumeId(id);
              setCurrentView('letter-builder');
            }}
            onOpenUpgradeModal={() => setUpgradeModalOpen(true)}
          />
        )}

        {currentView === 'builder' && user && activeResume && (
          <Builder 
            resume={activeResume}
            user={user}
            onUpdateResume={handleUpdateOneResume}
            onNavigateDashboard={() => setCurrentView('dashboard')}
            onOpenUpgradeModal={() => setUpgradeModalOpen(true)}
          />
        )}

        {currentView === 'letter-builder' && user && activeResume && (
          <CoverLetterBuilder 
            resume={activeResume}
            user={user}
            onNavigateDashboard={() => setCurrentView('dashboard')}
            onOpenUpgradeModal={() => setUpgradeModalOpen(true)}
          />
        )}
      </main>

      {/* 4. STRIPE SUBSCRIPTION PAYMENT CHECKOUT OVERLAY MODAL */}
      {upgradeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-150/95 bg-slate-950/80 backdrop-blur-sm animate-fade-in text-slate-100">
          <div className="relative w-full max-w-lg rounded-2xl border border-purple-500/30 bg-slate-900 shadow-2xl p-6 space-y-6 overflow-hidden">
            {/* Ambient purple spotlight graphic */}
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-purple-500/10 blur-[40px] pointer-events-none" />
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <CreditCard className="h-4.5 w-4.5 text-purple-400" />
                <span className="font-mono text-xs text-slate-400 uppercase tracking-widest font-semibold">Stripe Secure Gateway</span>
              </div>
              <button 
                onClick={() => setUpgradeModalOpen(false)}
                className="text-slate-500 hover:text-white p-1"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Plan briefing */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
              <div>
                <span className="font-mono text-[8px] text-purple-400 uppercase tracking-wider block">Plan selected</span>
                <strong className="text-sm font-sans font-bold text-white uppercase tracking-tight">Neural Premium SaaS</strong>
                <p className="text-[10px] text-slate-500">Unlimited compilation blocks, STAR phrase engines & waterless downloads.</p>
              </div>
              <div className="text-right">
                <span className="text-indigo-400 text-xs font-mono block">Weekly/Monthly</span>
                <strong className="text-lg text-white font-mono">$15.00</strong>
              </div>
            </div>

            {/* Mock Credit credentials inputs */}
            <form onSubmit={handleStripePaymentSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Cardholder Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Yasir Rao"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 focus:border-purple-500/30 p-2 text-xs text-white placeholder-slate-600 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Credit Number Details</label>
                <input
                  type="text"
                  required
                  placeholder="4242 4242 4242 4242"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 focus:border-purple-500/30 p-2 text-xs text-white placeholder-slate-600 outline-none font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Expiry Threshold</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full rounded-lg bg-slate-950 border border-slate-800 focus:border-purple-500/30 p-2 text-xs text-white placeholder-slate-600 outline-none font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[9px] text-slate-500 uppercase tracking-widest pl-0.5">Secure CVC Key</label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    placeholder="CVC"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    className="w-full rounded-lg bg-slate-950 border border-slate-800 focus:border-purple-500/30 p-2 text-xs text-white placeholder-slate-600 outline-none font-mono"
                  />
                </div>
              </div>

              {/* Guarantees list */}
              <div className="flex gap-2.5 text-[10px] text-slate-500 font-mono bg-slate-950/40 p-2 rounded-lg border border-slate-800">
                <Check className="h-3.5 w-3.5 text-cyan-400 mt-0.5 shrink-0" />
                <span>Instant Sandbox activation after authorization. Auto renews monthly until cancelled. Verified by Stripe APIs.</span>
              </div>

              {/* Stripe Trigger Button */}
              <button
                type="submit"
                disabled={paymentLoading}
                className="w-full h-11 relative flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 via-pink-600 to-indigo-600 text-xs font-bold text-white transition-opacity hover:opacity-95 shadow-[0_0_20px_rgba(168,85,247,0.2)]"
              >
                {paymentLoading ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-white" />
                ) : (
                  <>
                    <Award className="h-4 w-4 animate-pulse" />
                    <span>Authorize $15.00 Subscription</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
