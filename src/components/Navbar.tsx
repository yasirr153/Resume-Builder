import { Sparkles, Terminal, FileText, Lock, Award, Key, LogOut, User, LayoutDashboard } from "lucide-react";
import { UserProfile } from "../types";

interface NavbarProps {
  currentView: 'landing' | 'dashboard' | 'builder' | 'letter-builder' | 'login' | 'register';
  onNavigate: (view: 'landing' | 'dashboard' | 'builder' | 'letter-builder' | 'login' | 'register') => void;
  user: UserProfile | null;
  onLogout: () => void;
  onOpenUpgradeModal: () => void;
}

export default function Navbar({ currentView, onNavigate, user, onLogout, onOpenUpgradeModal }: NavbarProps) {
  return (
    <nav 
      id="main-navbar" 
      className="sticky top-0 z-50 w-full border-b border-white/5 bg-black/20 backdrop-blur-md px-4 py-4 sm:px-8 transition-colors relative"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* LOGO */}
        <div 
          id="logo-button"
          onClick={() => onNavigate('landing')} 
          className="flex cursor-pointer items-center gap-3 hover:opacity-90 transition-opacity"
        >
          <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Sparkles className="h-5 w-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-sans font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 uppercase">RESUMAI.PRO</span>
              <span className="rounded-md bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-cyan-400 border border-cyan-500/20">NEXUS</span>
            </div>
            <p className="font-mono text-[8px] text-slate-500 uppercase tracking-widest leading-none">Adaptive Talent Engine</p>
          </div>
        </div>

        {/* NAV SECTIONS */}
        <div className="hidden md:flex items-center gap-7">
          <button
            onClick={() => onNavigate('landing')}
            className={`font-sans text-sm font-medium tracking-wide transition-colors ${
              currentView === 'landing' ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            Home
          </button>
          
          <a
            href="#features-section"
            onClick={(e) => {
              if (currentView !== 'landing') {
                e.preventDefault();
                onNavigate('landing');
                setTimeout(() => {
                  document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
            className="font-sans text-sm font-medium tracking-wide text-slate-400 hover:text-white transition-colors"
          >
            Features
          </a>

          <a
            href="#templates-preview-section"
            onClick={(e) => {
              if (currentView !== 'landing') {
                e.preventDefault();
                onNavigate('landing');
                setTimeout(() => {
                  document.getElementById('templates-preview-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
            className="font-sans text-sm font-medium tracking-wide text-slate-400 hover:text-white transition-colors"
          >
            Templates
          </a>

          <a
            href="#pricing-section"
            onClick={(e) => {
              if (currentView !== 'landing') {
                e.preventDefault();
                onNavigate('landing');
                setTimeout(() => {
                  document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
            className="font-sans text-sm font-medium tracking-wide text-slate-400 hover:text-white transition-colors"
          >
            Pricing
          </a>

          <button
            onClick={() => {
              if (user) {
                onNavigate('dashboard');
              } else {
                onNavigate('login');
              }
            }}
            className={`font-sans text-sm font-medium tracking-wide transition-colors flex items-center gap-1.5 ${
              ['dashboard', 'builder', 'letter-builder'].includes(currentView) 
                ? 'text-cyan-400 animate-pulse' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </button>
        </div>

        {/* AUTH BUTTONS & TIER POOLS */}
        <div className="flex items-center gap-4.5">
          {user ? (
            <div className="flex items-center gap-3">
              {/* Plan Badge */}
              {user.subscriptionStatus === 'premium' ? (
                <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-purple-500/20 via-pink-500/10 to-blue-500/20 border border-purple-500/30 px-3 py-1 text-xs font-semibold text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)] animate-shimmer">
                  <Award className="h-3.5 w-3.5 text-pink-400 fill-pink-400/20 animate-spin-slow" />
                  <span>PREMIUM</span>
                </div>
              ) : (
                <button
                  onClick={onOpenUpgradeModal}
                  className="group relative flex items-center gap-1 overflow-hidden rounded-full bg-slate-900 border border-cyan-500/30 hover:border-cyan-400/80 px-3 py-1 text-xs font-medium text-cyan-300 transition-all cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.1)] active:scale-95"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Upgrade to Pro</span>
                </button>
              )}

              {/* API limits status badge */}
              <div className="hidden lg:flex items-center gap-1.5 rounded-lg bg-slate-900/80 border border-slate-800 px-2.5 py-1 text-xs">
                <span className="font-mono text-slate-500">Limits:</span>
                <span className={`font-mono font-bold ${
                  user.subscriptionStatus === 'premium' ? 'text-green-400' : 'text-amber-400'
                }`}>
                  {user.subscriptionStatus === 'premium' 
                    ? '∞' 
                    : `${user.maxGenerations - user.aiGenerationsUsed} left`}
                </span>
              </div>

              {/* User Dropdown Profile Pill */}
              <div className="flex items-center gap-2 border border-slate-800 bg-slate-950/80 p-1.5 rounded-full pr-3.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-cyan-400 text-xs font-bold border border-slate-700 font-mono">
                  {user.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="hidden sm:block text-left leading-none max-w-[90px]">
                  <p className="truncate text-[11px] font-medium text-white">{user.name}</p>
                  <p className="truncate text-[9px] text-slate-500 font-mono">
                    {user.subscriptionStatus === 'premium' ? 'PRO SEED' : 'FREE TIERS'}
                  </p>
                </div>
                <button 
                  onClick={onLogout}
                  title="Sign Out"
                  className="ml-1 hover:text-red-400 text-slate-500 cursor-pointer p-0.5 rounded-md hover:bg-slate-800/50 transition-all active:scale-95"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3.5">
              <button
                onClick={() => onNavigate('login')}
                className="px-5 py-2 rounded-full border border-white/10 hover:bg-white/5 text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                Log In
              </button>
              <button
                onClick={() => onNavigate('register')}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 font-sans text-xs sm:text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:scale-105 active:scale-98 transition-all cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
