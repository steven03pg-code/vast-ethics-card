import React, { useState, useEffect, useRef } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { BrandShell } from '../components/BrandShell';

interface WaitlistData {
  name: string;
  email: string;
  linkedin: string;
  affiliation: string;
  socials: string;
  useCase: string;
}

export const VastPage: React.FC = () => {
  const [formData, setFormData] = useState<WaitlistData>({
    name: '',
    email: '',
    linkedin: '',
    affiliation: '',
    socials: '',
    useCase: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  // Looping "Vast is..." state
  const phrases = ['fast.', 'honest.', 'kind.', 'yours.'];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const emailInputRef = useRef<HTMLInputElement>(null);
  // Cloudflare Worker endpoint — handles form relay with no external account required
  const FORM_ENDPOINT = 'https://vast-form-handler.steven03pg.workers.dev';

  // Listen for reduced motion settings
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleMotionChange);
    return () => mediaQuery.removeEventListener('change', handleMotionChange);
  }, []);

  // Set up looping interval for the brand text cycler
  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 2800);

    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      setSubmitError('Please fill in both your Name and Email.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      source: 'ethics_in_action_waitlist',
      name: formData.name,
      email: formData.email,
      linkedin: formData.linkedin || 'not provided',
      affiliation: formData.affiliation || 'not provided',
      socials: formData.socials || 'not provided',
      useCase: formData.useCase || 'not provided',
    };

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitSuccess(true);
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      console.error('Waitlist submission failed:', err);
      setSubmitError('Something went wrong — try again');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleScrollToForm = (e: React.MouseEvent) => {
    e.preventDefault();
    const formSection = document.getElementById('join');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => {
      if (emailInputRef.current) {
        emailInputRef.current.focus();
      }
    }, 400);
  };

  return (
    <BrandShell showNav={true} showFooter={true} activeNavTab="vast">
      
      {/* ══ HERO SECTION ══ */}
      <section className="relative overflow-hidden bg-softYellow/20 pt-16 pb-20 px-4 md:px-8 border-b border-ink/5">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-softYellow/60 border border-ink/5 mb-6 animate-fade-in shadow-sm select-none">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vastYellow opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-vastYellow"></span>
            </span>
            <span className="text-[10px] font-bold tracking-wider uppercase text-muted">
              Pre-Alpha Waitlist Active · Ethics in Action
            </span>
          </div>

          <h1 className="font-sans text-5xl md:text-7xl font-black tracking-tighter text-ink leading-[0.9] max-w-3xl">
            one assistant.<br />a whole vegan life.
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted font-bold max-w-2xl leading-relaxed">
            Vast is the vegan assistant for everything. Find certified places, scan food ingredients, ask ethical questions, and plan nutrition — all in one swift app, built by someone who actually lives this way.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md">
            <a
              href="#join"
              onClick={handleScrollToForm}
              className="w-full sm:w-auto bg-ink text-vastYellow font-black text-center py-4 px-8 rounded-xl text-base hover:opacity-95 hover:-translate-y-[1px] transition-premium shadow-md tactile-press select-none"
            >
              Join the Beta List
            </a>
            <Link
              to="/card"
              className="w-full sm:w-auto bg-offWhite text-ink font-bold text-center py-4 px-8 rounded-xl text-base border border-ink/10 hover:bg-softYellow/20 transition-premium shadow-sm tactile-press select-none"
            >
              Steven's Card &rarr;
            </Link>
          </div>

          {/* Looping Brand Values Text Cycler */}
          <div className="mt-14 flex flex-col items-center gap-1.5 min-h-[64px]" aria-live="polite">
            <span className="text-[10px] font-bold tracking-widest uppercase text-muted/55">
              our core commitment
            </span>
            <div className="text-2xl md:text-3xl font-black text-ink flex items-center justify-center gap-2 select-none">
              <span>Vast is</span>
              {prefersReducedMotion ? (
                <span className="text-vastYellow underline decoration-2">yours.</span>
              ) : (
                <div className="relative inline-flex overflow-hidden h-[1.1em] w-[6em] align-middle text-left">
                  {phrases.map((phrase, idx) => {
                    // Determine if the word should slide out to the top or be ready at the bottom
                    const isPrevious = 
                      idx === (phraseIndex - 1 + phrases.length) % phrases.length;
                    
                    return (
                      <span
                        key={phrase}
                        className={`absolute inset-0 flex items-center text-vastYellow whitespace-nowrap transition-all duration-500 ease-out ${
                          idx === phraseIndex
                            ? 'opacity-100 translate-y-0 filter blur-0'
                            : isPrevious
                            ? 'opacity-0 -translate-y-full filter blur-sm'
                            : 'opacity-0 translate-y-full filter blur-sm'
                        }`}
                      >
                        {phrase}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* ══ BENTO FEATURES GRID ══ */}
      <section className="py-20 px-4 md:px-8 bg-offWhite border-b border-ink/5">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center md:text-left mb-12">
            <span className="text-[10px] font-bold tracking-widest uppercase text-muted">
              what it does
            </span>
            <h2 className="font-sans text-3xl md:text-4xl font-black tracking-tight text-ink mt-2">
              Built for speed. Programmed with evidence.
            </h2>
            <p className="text-sm text-muted leading-relaxed mt-2 max-w-xl">
              Equipped with high-utility nutrition dashboards, wellness resources, personalized coaching insights, fast ingredient lookups, and local ethical directories.
            </p>
          </div>

          {/* Bento Columns (3 cards, offset heights and custom layouts) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            
            {/* CARD 1: FIND (Left Column) */}
            <div className="bg-softYellow/20 border border-ink/5 rounded-[2rem] p-8 flex flex-col justify-between shadow-[0_4px_24px_rgba(15,23,42,0.02)] transition-premium hover:shadow-[0_8px_32px_rgba(15,23,42,0.04)]">
              <div>
                <div className="w-10 h-10 rounded-xl bg-ink flex items-center justify-center mb-6">
                  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5 text-vastYellow">
                    <circle cx="8" cy="8" r="5" />
                    <path d="m12 12 3 3" />
                  </svg>
                </div>
                <h3 className="font-sans text-xl font-black tracking-tight text-ink">Find</h3>
                <p className="text-xs text-muted leading-relaxed mt-2 mb-6">
                  Verifiably vegan spaces, local businesses, animal sanctuaries, and community meetups near you.
                </p>
              </div>

              {/* Dynamic Mock List interface */}
              <div className="flex flex-col gap-2 bg-offWhite p-4 rounded-2xl border border-ink/5 mt-auto">
                <div className="flex justify-between items-center py-1.5 border-b border-ink/5 text-left">
                  <div>
                    <p className="text-xs font-bold text-ink">Tender Hope Sanctuary</p>
                    <p className="text-[9px] text-muted">Sanctuary &bull; 2.4 mi</p>
                  </div>
                  <span className="text-[9px] font-bold bg-vastYellow/40 text-ink px-1.5 py-0.5 rounded uppercase tracking-wider">
                    Visit
                  </span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-ink/5 text-left">
                  <div>
                    <p className="text-xs font-bold text-ink">The Velvet Oat Caf&eacute;</p>
                    <p className="text-[9px] text-muted">100% Vegan &bull; 0.6 mi</p>
                  </div>
                  <span className="text-[9px] font-bold bg-green-100 text-green-800 px-1.5 py-0.5 rounded uppercase tracking-wider">
                    Open
                  </span>
                </div>
                <div className="flex justify-between items-center py-1.5 text-left">
                  <div>
                    <p className="text-xs font-bold text-ink">Pure Blend Grocer</p>
                    <p className="text-[9px] text-muted">Eco-Shop &bull; 1.1 mi</p>
                  </div>
                  <span className="text-[9px] font-bold bg-ink/5 text-muted px-1.5 py-0.5 rounded uppercase tracking-wider">
                    1.1 mi
                  </span>
                </div>
              </div>
            </div>

            {/* CARD 2: ASK (Middle Column, higher visual density) */}
            <div className="bg-ink text-offWhite rounded-[2rem] p-8 flex flex-col justify-between shadow-[0_12px_40px_rgba(15,23,42,0.12)] border border-white/5 md:-translate-y-4">
              <div>
                <div className="w-10 h-10 rounded-xl bg-vastYellow flex items-center justify-center mb-6">
                  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5 text-ink">
                    <path d="M14 2H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Z" />
                    <path d="M6 6h6M6 9h6M6 12h4" />
                  </svg>
                </div>
                <h3 className="font-sans text-xl font-black tracking-tight text-vastYellow">Ask</h3>
                <p className="text-xs text-offWhite/60 leading-relaxed mt-2 mb-6">
                  Scan menu ingredients, ask ethical nuance queries, and search peer-reviewed nutritional research.
                </p>
              </div>

              {/* Chat bubble mock interface */}
              <div className="flex flex-col gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 mt-auto">
                <div className="text-left">
                  <span className="inline-block text-[8px] font-bold uppercase tracking-wider text-vastYellow mb-1">
                    You scanned label
                  </span>
                  <p className="text-[10px] font-mono text-offWhite/45 italic leading-none bg-black/20 p-2 rounded border border-white/5 truncate">
                    Ingredients: Flour, Water, L-Cysteine, Sugar...
                  </p>
                </div>
                <div className="text-left border-t border-white/5 pt-2">
                  <span className="inline-block text-[8px] font-bold uppercase tracking-wider text-vastYellow mb-0.5">
                    Vast Response
                  </span>
                  <p className="text-[10px] leading-relaxed text-offWhite/80">
                    L-Cysteine is typically sourced from animal feathers/bristles. <span className="text-vastYellow font-bold">Avoid this product.</span> Tap here to see local verified alternatives.
                  </p>
                </div>
              </div>
            </div>

            {/* CARD 3: DO (Right Column) */}
            <div className="bg-softYellow/20 border border-ink/5 rounded-[2rem] p-8 flex flex-col justify-between shadow-[0_4px_24px_rgba(15,23,42,0.02)] transition-premium hover:shadow-[0_8px_32px_rgba(15,23,42,0.04)]">
              <div>
                <div className="w-10 h-10 rounded-xl bg-ink flex items-center justify-center mb-6">
                  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5 text-vastYellow">
                    <rect x="2" y="3" width="14" height="13" rx="2" />
                    <path d="M6 2v2M12 2v2M2 8h14" />
                    <path d="M6 12h.01M9 12h.01M12 12h.01" />
                  </svg>
                </div>
                <h3 className="font-sans text-xl font-black tracking-tight text-ink">Do</h3>
                <p className="text-xs text-muted leading-relaxed mt-2 mb-6">
                  Automate daily micro-habits, check vitamins (B12), log plant variety points, and track vegan milestones.
                </p>
              </div>

              {/* Action checklist mock */}
              <div className="flex flex-col gap-2 bg-offWhite p-4 rounded-2xl border border-ink/5 mt-auto">
                <div className="flex items-center gap-2.5 py-1 text-left">
                  <div className="w-4 h-4 rounded-full bg-vastYellow flex items-center justify-center shrink-0 border border-ink/10 shadow-sm">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-ink">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold text-ink/80 leading-none">B12 Vitamin Check</span>
                </div>
                <div className="flex items-center gap-2.5 py-1 text-left">
                  <div className="w-4 h-4 rounded-full bg-vastYellow flex items-center justify-center shrink-0 border border-ink/10 shadow-sm">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-ink">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold text-ink/80 leading-none">Log 26 Plant Types</span>
                </div>
                <div className="flex items-center gap-2.5 py-1 text-left">
                  <div className="w-4 h-4 rounded-full border border-ink/20 shrink-0 bg-softYellow/20" />
                  <span className="text-xs font-bold text-ink/40 leading-none">Read Ethical Argument #4</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ══ VALUES QUOTES STRIP ══ */}
      <section className="bg-charcoal text-offWhite py-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none technical-grid-dark opacity-35" aria-hidden="true" />
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <span className="text-[10px] font-bold tracking-widest uppercase text-vastYellow/60">
            our foundational principles
          </span>
          <h2 className="font-sans text-3xl md:text-4xl font-black tracking-tight text-offWhite mt-2 mb-12">
            Why we are building Vast.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            
            <div className="border-b border-white/5 md:border-b-0 md:border-r border-white/5 pb-8 md:pb-0 md:pr-8">
              <span className="block text-[10px] font-bold tracking-widest uppercase text-vastYellow leading-none mb-2">
                Evidence-first philosophy
              </span>
              <p className="font-serif-custom italic text-xl text-offWhite/80 leading-relaxed font-light">
                "Rooted strictly in peer-reviewed scientific consensus, biochemical research, and proven nutritional medicine. Bringing structured data and clarity to your personal coaching and wellness journey."
              </p>
            </div>

            <div className="pb-4">
              <span className="block text-[10px] font-bold tracking-widest uppercase text-vastYellow leading-none mb-2">
                Animals-first commitment
              </span>
              <p className="font-serif-custom italic text-xl text-offWhite/80 leading-relaxed font-light">
                "Built directly for animals, people, and the planet. We measure our success solely by how simple we make it for the world to choose plant-based alternatives daily."
              </p>
            </div>

            <div className="border-t border-white/5 pt-8 md:pr-8 md:border-r border-white/5">
              <span className="block text-[10px] font-bold tracking-widest uppercase text-vastYellow leading-none mb-2">
                Abundance mindset
              </span>
              <p className="font-serif-custom italic text-xl text-offWhite/80 leading-relaxed font-light">
                "Ethical living shouldn't feel like a subtraction. Vast focuses on finding flavor, local discoveries, new ingredients, and expansive freedom. Never a lecture."
              </p>
            </div>

            <div className="border-t border-white/5 pt-8">
              <span className="block text-[10px] font-bold tracking-widest uppercase text-vastYellow leading-none mb-2">
                Designed to give back
              </span>
              <p className="font-serif-custom italic text-xl text-offWhite/80 leading-relaxed font-light">
                "We believe in action, not talk. A portion of all premium membership revenues is pooled and distributed directly to animal rescue shelters and grassroots vegan advocacy groups."
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ══ COMPARATIVE GRID ("WHAT IT REPLACES") ══ */}
      <section className="py-20 px-4 md:px-8 bg-offWhite border-b border-ink/5">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <span className="text-[10px] font-bold tracking-widest uppercase text-muted">
              frictionless efficiency
            </span>
            <h2 className="font-sans text-3xl md:text-4xl font-black tracking-tight text-ink mt-2">
              One app instead of four.
            </h2>
            <p className="text-sm text-muted leading-relaxed mt-2 max-w-xl mx-auto">
              Living plant-based is simple in concept, but currently requires dragging your life across multiple separate, clunky browser tabs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            
            <div className="bg-softYellow/15 border border-ink/5 rounded-2xl p-5 text-left">
              <span className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">Replaces HappyCow</span>
              <h4 className="font-sans text-base font-black text-ink leading-tight">Fast Directory</h4>
              <p className="text-[11px] text-muted leading-relaxed mt-1.5">
                No ads, no paid placement algorithms. Just ultra-fast, local verified options with active maps.
              </p>
            </div>

            <div className="bg-softYellow/15 border border-ink/5 rounded-2xl p-5 text-left">
              <span className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">Nutrition Dashboard</span>
              <h4 className="font-sans text-base font-black text-ink leading-tight">Calm Nutrition</h4>
              <p className="text-[11px] text-muted leading-relaxed mt-1.5">
                Powerful, chronometer-style dashboards to easily track daily nutrients, macro balance, protein intake, and B12 frequencies without the calorie-counting anxiety.
              </p>
            </div>

            <div className="bg-softYellow/15 border border-ink/5 rounded-2xl p-5 text-left">
              <span className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">Replaces Notes App</span>
              <h4 className="font-sans text-base font-black text-ink leading-tight">Stored Routines</h4>
              <p className="text-[11px] text-muted leading-relaxed mt-1.5">
                Keep meal plans, sanctuary travel details, grocery lists, and B12 frequencies organized.
              </p>
            </div>

            <div className="bg-softYellow/15 border border-ink/5 rounded-2xl p-5 text-left">
              <span className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">Replaces ChatGPT</span>
              <h4 className="font-sans text-base font-black text-ink leading-tight">Fact Checking</h4>
              <p className="text-[11px] text-muted leading-relaxed mt-1.5">
                No hallucinations or general slop. Our responses are checked directly against actual food additives indexes.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ══ FOUNDER SECTION ══ */}
      <section className="py-16 px-4 md:px-8 bg-offWhite border-b border-ink/5">
        <div className="max-w-2xl mx-auto text-left">
          <span className="text-[10px] font-bold tracking-wider uppercase text-muted">Who built it</span>
          
          <div className="flex gap-4 items-center mt-3 mb-6">
            <div className="w-16 h-16 rounded-full shrink-0 overflow-hidden border-2 border-vastYellow shadow-sm">
              <img
                src="/steven-profile.jpg"
                alt="Steven Muratcea"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div>
              <h3 className="font-sans text-2xl font-black tracking-tight text-ink leading-tight">
                Steven Muratcea
              </h3>
              <p className="text-sm text-muted font-bold">Founder of Vast</p>
            </div>
          </div>

          <p className="text-base text-ink/75 leading-relaxed">
            I'm Steven — a vegan dad based in London, Ontario, who frequently spends time in Toronto. Some weeks living ethically feels effortless. Other weeks it's three apps, four tabs, and a low hum of "wait, is this actually vegan?"
          </p>
          <p className="text-base text-ink/75 leading-relaxed mt-4">
            I spent years in tech, taught myself to build, and I'm using every tool I have to make one calm, honest place for ethical living. Solo-built. Partnership-minded from day one.
          </p>
        </div>
      </section>
 
      {/* ══ WAILIST INGESTION FORM ══ */}
      <section id="join" className="py-20 px-4 md:px-8 bg-softYellow/20 relative">
        <div className="max-w-md mx-auto relative z-10">
          
          {!submitSuccess ? (
            <div className="bg-offWhite rounded-[2rem] border border-ink/5 p-8 shadow-[0_12px_32px_rgba(15,23,42,0.04)]">
              
              <div className="text-center mb-6">
                <span className="text-[10px] font-bold tracking-widest uppercase text-muted">
                  limited beta release
                </span>
                <h3 className="font-sans text-2xl font-black text-ink tracking-tight mt-1">
                  Secure your slot.
                </h3>
                <p className="text-xs text-muted leading-relaxed mt-2">
                  Perfect for individuals, vegan businesses, animal sanctuaries, and service providers at the AVA Summit. Sign up below to get featured, show your services, and play a direct role in building Vast!
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label htmlFor="w-name" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                    Full Name <span className="text-vastYellow font-black">*</span>
                  </label>
                  <input
                    type="text"
                    id="w-name"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-softYellow/20 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20 text-sm"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label htmlFor="w-email" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                    Email Address <span className="text-vastYellow font-black">*</span>
                  </label>
                  <input
                    type="email"
                    id="w-email"
                    ref={emailInputRef}
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-softYellow/20 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20 text-sm"
                  />
                </div>

                {/* LinkedIn */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label htmlFor="w-linkedin" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                    LinkedIn URL <span className="text-[9px] font-normal lowercase opacity-60">(optional)</span>
                  </label>
                  <input
                    type="url"
                    id="w-linkedin"
                    placeholder="linkedin.com/in/yourname"
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    className="bg-softYellow/20 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20 text-sm"
                  />
                </div>

                {/* Other Socials */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label htmlFor="w-socials" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                    Other Social Media <span className="text-[9px] font-normal lowercase opacity-60">(optional)</span>
                  </label>
                  <input
                    type="text"
                    id="w-socials"
                    placeholder="Instagram handle, Telegram, Twitter handle…"
                    value={formData.socials}
                    onChange={(e) => setFormData({ ...formData, socials: e.target.value })}
                    className="bg-softYellow/20 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20 text-sm"
                  />
                </div>

                {/* Affiliation */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label htmlFor="w-affiliation" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                    Sanctuary, Business, or Service Affiliation <span className="text-[9px] font-normal lowercase opacity-60">(optional)</span>
                  </label>
                  <input
                    type="text"
                    id="w-affiliation"
                    placeholder="E.g. Tender Hope Sanctuary, Velvet Oat Café, Culinary Coach..."
                    value={formData.affiliation}
                    onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
                    className="bg-softYellow/20 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20 text-sm"
                  />
                </div>

                {/* Use Case */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label htmlFor="w-usecase" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                    What vegan tool do you wish existed? <span className="text-[9px] font-normal lowercase opacity-60">(optional)</span>
                  </label>
                  <textarea
                    id="w-usecase"
                    rows={3}
                    placeholder="E.g. Describe your business/sanctuary to get featured, highlight services you offer, or share the tools you wish existed..."
                    value={formData.useCase}
                    onChange={(e) => setFormData({ ...formData, useCase: e.target.value })}
                    className="bg-softYellow/20 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full font-black text-center py-4 px-6 rounded-xl text-base transition-premium shadow-md tactile-press ${
                    submitError
                      ? 'bg-red-50 border border-red-200 text-red-700'
                      : 'bg-ink text-vastYellow hover:opacity-95'
                  }`}
                >
                  {isSubmitting ? 'Submitting...' : submitError ? 'Submission Failed — Retry' : 'Join Closed Beta'}
                </button>

                {submitError && (
                  <p className="text-center text-xs text-muted mt-2">
                    Or register directly via email:{' '}
                    <a
                      href={`mailto:steven@nolow.life?subject=Join Vast Waitlist&body=Hi Steven,%0A%0APlease add me to the waitlist!%0AName: ${formData.name}%0AEmail: ${formData.email}`}
                      className="text-ink font-bold hover:underline text-sm"
                    >
                      steven@nolow.life
                    </a>
                  </p>
                )}

              </form>

            </div>
          ) : (
            <div className="bg-ink text-offWhite rounded-[2rem] p-10 text-center shadow-xl border border-white/5 animate-fade-in" role="alert">
              <div className="w-14 h-14 rounded-full bg-vastYellow text-ink mx-auto flex items-center justify-center mb-6 shadow-sm">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h4 className="font-sans text-2xl font-black tracking-tight text-vastYellow mb-3">
                You're on the list.
              </h4>
              <p className="text-sm text-offWhite/75 leading-relaxed max-w-sm mx-auto">
                Thank you for joining our private waitlist. I will reach out personally via <span className="text-vastYellow font-bold">steven@nolow.life</span> within 48 hours to share your early access details.
              </p>
              
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-2">
                <p className="text-xs text-offWhite/45">
                  Have quick ideas on what features you want most?
                </p>
                <a
                  href="mailto:steven@nolow.life?subject=Vast Idea!"
                  className="inline-block text-xs font-bold text-vastYellow hover:underline"
                >
                  Email Steven directly &rarr;
                </a>
              </div>
            </div>
          )}

        </div>
      </section>

    </BrandShell>
  );
};
