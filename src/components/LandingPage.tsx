import { Sparkles, Star, Check, HelpCircle, FileText, Bot, Briefcase, Zap, Shield, ArrowRight, UserCheck } from "lucide-react";
import { useState } from "react";

interface LandingPageProps {
  onStartBuilding: () => void;
  onSelectPlan: (plan: 'free' | 'premium') => void;
}

export default function LandingPage({ onStartBuilding, onSelectPlan }: LandingPageProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const templates = [
    {
      id: "chronos",
      name: "Chronos Elite",
      style: "Cybernetic, Electric-violet borders, modern tech-mono styling",
      bgClass: "bg-slate-900 border border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.1)]",
      accent: "text-purple-400",
      sampleRole: "Lead Quant Engineer"
    },
    {
      id: "neomural",
      name: "Neomural Minimalist",
      style: "Classic editorial serif typography representation, golden accents",
      bgClass: "bg-slate-900 border border-amber-500/15 shadow-[0_0_30px_rgba(245,158,11,0.08)]",
      accent: "text-amber-400",
      sampleRole: "Design Director"
    },
    {
      id: "aether",
      name: "Aether Light / Responsive",
      style: "Crisp grid system, high density, developer-first layout",
      bgClass: "bg-slate-900 border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.1)]",
      accent: "text-cyan-400",
      sampleRole: "Distributed Systems Architect"
    }
  ];

  const features = [
    {
      icon: <Bot className="h-6 w-6 text-cyan-400" />,
      title: "Generative AI Outline",
      desc: "Instant candidate profile extraction creating fully formatted resume text in 60 seconds."
    },
    {
      icon: <Zap className="h-6 w-6 text-purple-400" />,
      title: "STAR Model Bullet Proofing",
      desc: "Our AI transforms simple task lists into metrics-driven results matching top recruiters."
    },
    {
      icon: <Shield className="h-6 w-6 text-pink-400" />,
      title: "Real-Time ATS Screening",
      desc: "Calculates an official parsing score and suggests precise keywords to pass gatekeeping filters."
    },
    {
      icon: <FileText className="h-6 w-6 text-blue-400" />,
      title: "Cover Letter Composer",
      desc: "Outputs elegant, job-description-tailored cover letters synchronously from your credentials."
    }
  ];

  return (
    <div className="relative min-h-screen text-slate-100 overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-20 md:pt-32 md:pb-28 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="absolute top-20 left-1/2 -z-10 h-72 w-72 sm:h-96 sm:w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[90px]" />
        <div className="absolute top-40 left-10 -z-10 h-56 w-56 rounded-full bg-purple-500/5 blur-[80px]" />

        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-spin-slow" />
            <span>Introducing ATS-Grounding Engine V3</span>
          </div>

          <h1 className="font-sans font-extrabold text-4xl sm:text-6xl tracking-tight text-white leading-[1.1] sm:leading-none">
            Forge Executive Resumes with <br/>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Adaptive Intelligence
            </span>
          </h1>

          <p className="font-sans text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
            A premium SaaS built for high-demand architects, developers, and product leaders. Bypass screening bots, optimize bullet metrics in real-time, and download beautiful print-ready portfolios under modern 3D designs.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              id="hero-cta-button"
              onClick={onStartBuilding}
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-7 py-3.5 font-sans font-bold text-white shadow-[0_0_25px_rgba(6,182,212,0.35)] hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] transition-all cursor-pointer hover:scale-[1.02] active:scale-98"
            >
              <span>Build My AI Resume Now</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#pricing-section"
              className="w-full sm:w-auto flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 px-7 py-3.5 font-sans font-semibold text-slate-300 transition-all cursor-pointer text-center"
            >
              Explore Pricing
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 pt-6 text-slate-500 text-xs font-mono">
            <div className="flex items-center gap-1">
              <Check className="h-4 w-4 text-green-400" />
              <span>Standard 10-Section Architecture</span>
            </div>
            <div className="flex items-center gap-1">
              <Check className="h-4 w-4 text-green-400" />
              <span>ATS Compliance Checked</span>
            </div>
          </div>
        </div>

        {/* Hero Interactive visual dashboard graphic mock */}
        <div className="relative mt-16 max-w-5xl mx-auto rounded-2xl border border-slate-800/80 bg-slate-950/60 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-md">
          <div className="flex items-center justify-between px-4 py-2 bg-slate-900/40 border-b border-slate-800 rounded-t-xl text-xs text-slate-500 font-mono">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
            </div>
            <span className="text-cyan-500/60">https://nexus-ai-builder.cloud/workspace</span>
            <span className="text-[10px] text-slate-700">60 FPS Render</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 min-h-[340px]">
            {/* Left controller graphic */}
            <div className="md:col-span-4 bg-slate-900/60 rounded-xl p-4 border border-slate-800/50 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1.5 rounded-lg">
                  <Bot className="h-4 w-4 text-purple-400" />
                  <span className="text-[11px] font-mono font-medium text-purple-300">A.I. Refine Active</span>
                </div>
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-1.5">Selected Bullet</h4>
                <div className="text-xs text-slate-100 bg-slate-950/80 p-3 rounded-lg border border-slate-800/80 italic">
                  &quot;I helped fix server bugs on cloud systems.&quot;
                </div>
                <div className="h-4" />
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-1.5">Optimized Output (STAR)</h4>
                <div className="text-xs text-cyan-300 bg-slate-950/80 p-3 rounded-lg border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.05)]">
                  &quot;Orchestrated fault-tolerant cloud configurations; reduced runtime server bugs by 42% and secured platform uptime metrics.&quot;
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800/60 flex justify-between items-center text-[11px] text-slate-500 font-mono">
                <span>ATS Fit Rate</span>
                <span className="text-green-400 font-bold">94% Core Match</span>
              </div>
            </div>
            {/* Right CV rendering graphic */}
            <div className="md:col-span-8 bg-slate-900/20 rounded-xl p-5 border border-slate-800/50 flex flex-col">
              <div className="flex border-b border-purple-500/20 pb-3 justify-between items-start">
                <div>
                  <h3 className="font-sans text-base font-semibold text-white tracking-tight">ALEX RIVERA</h3>
                  <p className="text-xs text-purple-400 font-mono">Senior Full-Stack AI Engineer</p>
                </div>
                <span className="text-[10px] text-slate-500 font-mono uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700">Chronos Style</span>
              </div>
              <p className="text-[11px] text-slate-400 italic py-3 line-clamp-2">
                &quot;Distinguished solutions architect targeting large-scale web pipelines. Reduced microservices deployment blocks to minimal levels using scalable Kubernetes nodes ...&quot;
              </p>
              <div className="mt-auto space-y-2 border-t border-slate-800/40 pt-3">
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                  <span>ATS Score Check</span>
                  <span className="text-cyan-400">88 Score Grade</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE FEATURES LISTING */}
      <section id="features-section" className="relative py-20 bg-slate-950/40 border-y border-slate-900 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="absolute top-10 right-10 -z-10 h-72 w-72 rounded-full bg-purple-500/5 blur-[90px]" />
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Comprehensive Suite of <span className="text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">Core AI Capabilities</span>
          </h2>
          <p className="text-slate-400 font-sans text-sm sm:text-base">
            Engineered precisely around the technical constraints of senior engineers, marketing leads, and administrative roles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div 
              key={idx}
              id={`feature-card-${idx}`}
              className="group relative rounded-xl border border-slate-800/60 bg-slate-900/20 p-5 p-6 hover:border-slate-700/80 transition-all shadow-[0_4px_25px_rgba(0,0,0,0.15)] flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
                  {feat.icon}
                </div>
                <h3 className="font-sans font-semibold text-lg text-white group-hover:text-cyan-400 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. RESUME TEMPLATES LISTING */}
      <section id="templates-preview-section" className="py-20 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Sleek, High-End <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text font-bold">ATS-Optimized Templates</span>
          </h2>
          <p className="text-slate-400 text-sm">
            Toggle, preview, and instantly write. Layouts render automatically in beautiful print layout styles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {templates.map((tmpl) => (
            <div 
              key={tmpl.id}
              className={`rounded-xl p-6 ${tmpl.bgClass} flex flex-col justify-between relative overflow-hidden group hover:scale-[1.01] transition-transform`}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className={`font-mono text-xs font-semibold ${tmpl.accent}`}>{tmpl.name}</span>
                  <span className="text-[9px] text-slate-500 font-mono uppercase bg-slate-950 px-2 py-0.5 rounded border border-slate-800">HTML rendering</span>
                </div>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  {tmpl.style}
                </p>
                <div className="mt-4 bg-slate-950 rounded-lg p-3 border border-slate-800 text-[10px] font-mono text-slate-400 space-y-1.5 shadow-inner">
                  <p className="text-white font-sans font-semibold text-xs border-b border-slate-800 pb-1">Candidate Profile</p>
                  <p><strong className={tmpl.accent}>Role:</strong> {tmpl.sampleRole}</p>
                  <p><strong>Uptime:</strong> 99.991% System Redcap</p>
                  <p><strong>Refactor:</strong> 34% Reductions in Bloats</p>
                </div>
              </div>
              <button
                onClick={onStartBuilding}
                className="mt-6 w-full flex items-center justify-center gap-1.5 rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Compile with This Layout</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TESTIMONIALS SECTION */}
      <section className="py-25 bg-slate-950/20 border-t border-slate-900 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-sans font-bold text-3xl text-white tracking-tight">
              Trusted by Distinquished <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Tech Architects</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              We asked senior hires from prominent cloud agencies and startup portals how our PDF architectures handled critical review committees.
            </p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-4 w-4 text-amber-400 fill-amber-400" />
              ))}
              <span className="ml-1 text-slate-300 font-mono text-xs">5.0 Recruiter Score</span>
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-5 space-y-4">
              <p className="text-xs text-slate-300 italic">
                &quot;The ATS score tracker is brilliant. I updated my developer profile, inserted the suggested cloud keywords, and scored an instantaneous interview with a major unicorn stream agency.&quot;
              </p>
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-mono font-bold text-[10px] text-cyan-400">
                  MC
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-xs text-white leading-none">Marcus C.</h4>
                  <p className="text-[10px] text-slate-500 font-mono uppercase">Staff Infrastructure Driver</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-5 space-y-4">
              <p className="text-xs text-slate-300 italic">
                &quot;Bypassing low-fidelity builders for Chronos elite was my best decision. Getting print-layout visual templates that remain fully copy-editable in actual PDF formats solved all deployment hurdles.&quot;
              </p>
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-mono font-bold text-[10px] text-purple-400">
                  SL
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-xs text-white leading-none">Sarah L.</h4>
                  <p className="text-[10px] text-slate-500 font-mono uppercase">Principal Director of Product</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRICING SECTION */}
      <section id="pricing-section" className="py-24 max-w-7xl mx-auto px-4 sm:px-8 border-t border-slate-900 relative">
        <div className="absolute bottom-20 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/5 blur-[100px]" />
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Flexible, Elegant <span className="text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text font-bold">Monetization Tiers</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Access robust, professional AI resume builder templates. Pay via fully integrated, seamless Stripe upgrades.
          </p>

          {/* Billing Cycle Selector */}
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 max-w-xs mx-auto mt-4">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                billingCycle === 'monthly' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1 ${
                billingCycle === 'yearly' ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Yearly</span>
              <span className="bg-purple-900/60 text-purple-200 border border-purple-800 text-[8px] px-1 py-0.5 rounded uppercase font-mono tracking-normal text-[8px]">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* FREE PLAN */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6 md:p-8 flex flex-col justify-between backdrop-blur-sm">
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-slate-500 uppercase tracking-widest text-[10px]">Tier Alpha</span>
                <h3 className="font-sans font-extrabold text-2xl text-white">Free Starter</h3>
                <p className="text-xs text-slate-400 font-sans">Ideal for testing out visual CV templates and drafting initial bullet points.</p>
              </div>

              <div className="flex items-baseline gap-1 py-2">
                <span className="font-sans font-extrabold text-white text-4xl sm:text-5xl">$0</span>
                <span className="text-slate-500 text-xs">/ forever</span>
              </div>

              <div className="border-t border-slate-800 pt-6 space-y-3.5">
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">What is included:</h4>
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span>3 Professional Resumes per Account</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span>Basic Resume Templates Preview</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span>Standard PDF Download with watermark</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <HelpCircle className="h-3.5 w-3.5 text-slate-600 shrink-0" />
                    <span className="line-through">AI experience rewriter (metrics-driven)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <HelpCircle className="h-3.5 w-3.5 text-slate-600 shrink-0" />
                    <span className="line-through">ATS score tracker / Keyword optimization</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => onSelectPlan('free')}
              className="mt-8 w-full rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 py-3 text-xs font-bold text-white transition-all cursor-pointer text-center hover:bg-slate-800 active:scale-98"
            >
              Sign up for Free
            </button>
          </div>

          {/* PREMIUM PLAN */}
          <div className="rounded-2xl border border-purple-500/40 bg-gradient-to-b from-slate-900/60 to-purple-950/20 p-6 md:p-8 flex flex-col justify-between relative shadow-[0_0_35px_rgba(147,85,247,0.15)] backdrop-blur-sm">
            <div className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 p-[1px] shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <span className="flex items-center gap-1 rounded-full bg-slate-950 px-3 py-1 text-[10px] font-bold text-purple-200">
                <Sparkles className="h-3 w-3 text-pink-400 animate-pulse" />
                <span>POPULAR CHOICES</span>
              </span>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-purple-400 uppercase tracking-widest text-[10px]">Tier Sigma - Pro</span>
                <h3 className="font-sans font-extrabold text-2xl text-white">Neural Premium</h3>
                <p className="text-xs text-purple-300 font-sans">For aggressive job applicants demanding perfect conversion statistics.</p>
              </div>

              <div className="flex items-baseline gap-1 py-2">
                <span className="font-sans font-extrabold text-white text-4xl sm:text-5xl">
                  {billingCycle === 'monthly' ? "$19" : "$15"}
                </span>
                <span className="text-purple-400 text-xs">/ month billed {billingCycle}</span>
              </div>

              <div className="border-t border-purple-500/20 pt-6 space-y-3.5">
                <h4 className="text-xs font-mono text-purple-400 uppercase tracking-wider font-semibold">Unlock Premium Capabilities:</h4>
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-purple-200">
                    <Check className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                    <span>Unlimited AI Resumes & Generation Credits</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-purple-200">
                    <Check className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                    <span>Full Premium Layout Layout (Chronos + others)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-purple-200">
                    <Check className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                    <span>Fully Clean PDF Compile (No Watermarks)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-purple-200">
                    <Check className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                    <span className="font-bold underline">Advanced AI STAR Rewrite Engine</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-purple-200">
                    <Check className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                    <span>Interactive ATS score auditor & feedback checklist</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-purple-200">
                    <Check className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                    <span>Tailored Cover Letter Generation matching description</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              id="premium-purchase-button"
              onClick={() => onSelectPlan('premium')}
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-purple-500 via-pink-600 to-blue-600 py-3.5 text-xs font-bold text-white transition-all cursor-pointer text-center hover:opacity-95 shadow-[0_4px_20px_rgba(168,85,247,0.3)] active:scale-98 hover:scale-[1.01]"
            >
              Secure Subscriptions with Stripe
            </button>
          </div>

        </div>
      </section>

      {/* 6. FAQ SECTIONS */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-8 border-t border-slate-900">
        <div className="text-center space-y-2 mb-12">
          <HelpCircle className="h-8 w-8 text-cyan-400 mx-auto animate-pulse" />
          <h2 className="font-sans font-bold text-2xl text-white tracking-tight">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-500">Everything a professional candidate needs to know about pricing, security, and exports.</p>
        </div>

        <div className="space-y-3">
          {[
            {
              q: "How does the AI optimize my bullet points?",
              a: "We query our specialized ATS alignment engine proxy which is powered by premium Gemini V3 flash models. The engine evaluates semantic relevance, checks for action verbs, and integrates concrete KPI metrics using the STAR methodology."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Absolutely. Billing is handled through securely encrypted Stripe customer portal configurations. You can cancel, downgrade, or change cycles in two clicks with no penalty charges."
            },
            {
              q: "Is my personal work data private and secure?",
              a: "Yes. All resumes and user data are managed using compliant, modern local storage sandboxes and secure express server endpoints. We do not sell user data to search companies."
            },
            {
              q: "What formatting sizes are supported for downloads?",
              a: "Our exporter constructs native HTML structures designed for beautiful, print-ready page heights (A4 / Letter sizes) with custom print parameters, making them instantly clickable on PDF exports."
            }
          ].map((item, idx) => (
            <div 
              key={idx}
              className="rounded-xl border border-slate-800 bg-slate-900/10 overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between px-5 py-4 text-left font-sans text-sm font-semibold text-white hover:bg-slate-900/40 transition-colors"
              >
                <span>{item.q}</span>
                <span className={`text-cyan-400 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`}>▼</span>
              </button>
              {activeFaq === idx && (
                <div className="px-5 py-4 text-xs text-slate-400 border-t border-slate-800 bg-slate-950/20 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. SECURE FOOTER */}
      <footer className="border-t border-slate-900 py-12 max-w-7xl mx-auto px-4 sm:px-8 text-center text-xs text-slate-600 space-y-4">
        <div className="flex justify-center items-center gap-2">
          <Sparkles className="h-4 w-4 text-cyan-500" />
          <span className="font-sans font-bold text-slate-400">RESUME A.I. NEXUS SUITE</span>
        </div>
        <p className="max-w-md mx-auto">Providing advanced semantic resume templates and ATS score checks for elite SaaS builders across international borders.</p>
        <p className="font-mono text-[9px] text-slate-700">© 2026 NeuralNexus Inc. All rights secured. Secured by AES-256 Cloud Infrastructure.</p>
      </footer>

    </div>
  );
}
