import React, { useState } from 'react';
import { Sparkles, Mail, Lock, User, ShieldCheck } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthWindowProps {
  initialType: 'login' | 'register';
  onAuthSuccess: (user: UserProfile) => void;
  onNavigateLanding: () => void;
}

export default function AuthWindow({ initialType, onAuthSuccess, onNavigateLanding }: AuthWindowProps) {
  const [authType, setAuthType] = useState<'login' | 'register'>(initialType);
  const [email, setEmail] = useState('raoyasir1053@gmail.com'); // Prepopulated for seamless UX
  const [name, setName] = useState('Yasir Rao');
  const [password, setPassword] = useState('********');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    setTimeout(() => {
      try {
        if (!email || !password) {
          setErrorMsg('Please populate all credential inputs.');
          setLoading(false);
          return;
        }

        // Simulate successful database/firebase user resolution
        const simulatedProfile: UserProfile = {
          id: `usr-${Math.floor(Math.random() * 10000)}`,
          name: authType === 'login' ? (email.includes('yasir') ? 'Yasir Rao' : 'A.I. Developer') : name,
          email: email,
          subscriptionStatus: 'free', // Defaults to free, user can upgrade
          aiGenerationsUsed: 0,
          maxGenerations: 3
        };

        // Persist simulated user session
        localStorage.setItem('nexus_user_profile', JSON.stringify(simulatedProfile));
        onAuthSuccess(simulatedProfile);
      } catch (err: any) {
        setErrorMsg('Authentication pipeline failed. Please retry.');
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div id="auth-full-screen" className="relative flex min-h-[85vh] items-center justify-center p-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[90px]" />
      <div className="absolute bottom-10 right-10 -z-10 h-64 w-64 rounded-full bg-purple-500/10 blur-[80px]" />

      <div className="relative w-full max-w-md rounded-2xl border border-slate-800/80 bg-slate-950/80 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-md">
        {/* Head tag */}
        <div className="flex justify-between items-center border-b border-slate-900 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4.5 w-4.5 text-cyan-400" />
            <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">Gate Authentication</span>
          </div>
          <button 
            type="button"
            onClick={onNavigateLanding}
            className="text-[10px] text-slate-500 hover:text-white"
          >
            ← Back Home
          </button>
        </div>

        <div className="space-y-2 text-center mb-6">
          <h2 className="font-sans font-bold text-2xl text-white">
            {authType === 'login' ? 'Nexus Suite Portal' : 'Forge Account'}
          </h2>
          <p className="text-xs text-slate-400">
            {authType === 'login' 
              ? 'Enter credentials to load resume profiles and launch audits.' 
              : 'Register your email to secure premium custom layout states.'}
          </p>
        </div>

        {errorMsg && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400 mb-4 font-sans text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {authType === 'register' && (
            <div className="space-y-1">
              <label className="font-mono text-[11px] text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2.5 pl-10 text-xs text-white placeholder-slate-500 outline-none"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="font-mono text-[11px] text-slate-400 uppercase tracking-widest pl-1">Workspace Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="email"
                required
                placeholder="raoyasir1053@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2.5 pl-10 text-xs text-white placeholder-slate-500 outline-none font-mono"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-mono text-[11px] text-slate-400 uppercase tracking-widest pl-1">Security Keyphrase</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-500/40 p-2.5 pl-10 text-xs text-white placeholder-slate-500 outline-none font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full relative flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 py-3 text-xs font-bold text-white transition-opacity hover:opacity-95 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
          >
            {loading ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-white" />
            ) : (
              <>
                <span>Launch Cloud Workspace</span>
                <ShieldCheck className="h-4 w-4 text-white" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-900/60 text-center text-xs space-y-2">
          {authType === 'login' ? (
            <p className="text-slate-500">
              New to NeuralNexus?{' '}
              <button
                type="button"
                onClick={() => setAuthType('register')}
                className="text-cyan-400 hover:underline cursor-pointer"
              >
                Create workspace profile
              </button>
            </p>
          ) : (
            <p className="text-slate-500">
              Already have a workspace?{' '}
              <button
                type="button"
                onClick={() => setAuthType('login')}
                className="text-cyan-400 hover:underline cursor-pointer"
              >
                Log in with credentials
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
