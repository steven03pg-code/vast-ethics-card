import React, { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { BrandShell } from '../components/BrandShell';
import { downloadVCard } from '../utils/vcard';

type TabType = 'card' | 'vast';

interface IngestionData {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  socials: string;
  met: string;
  beta: boolean;
  network_opt_in: boolean;
}

export const CardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('card');
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  
  // Lead Form States
  const [formData, setFormData] = useState<IngestionData>({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    socials: '',
    met: '',
    beta: true,
    network_opt_in: false,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const emailInputRef = useRef<HTMLInputElement>(null);
 
  // Cloudflare Worker endpoint — handles form relay with no external account required
  const FORM_ENDPOINT = 'https://vast-form-handler.steven03pg.workers.dev';
 
  const handleDownloadContact = () => {
    const success = downloadVCard();
    if (success) {
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 5000);
    }
  };
 
  const handleNativeShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    const shareData = {
      title: 'Steven Muratcea — Vast',
      text: 'Connect with Steven Muratcea, Founder of Vast, at AVA Summit 2026.',
      url: window.location.origin,
    };
 
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share cancelled or failed:', err);
      }
    } else {
      // Clipboard fallback
      try {
        await navigator.clipboard.writeText(window.location.origin);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      } catch (err) {
        alert('Copy link fallback: ' + window.location.origin);
      }
    }
  };
 
  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim()) {
      setSubmitError('Please fill in both your Name and Email.');
      return;
    }
 
    setIsSubmitting(true);
    setSubmitError(null);
 
    const payload = {
      source: 'ethics_in_action_card',
      name: formData.name,
      email: formData.email,
      phone: formData.phone || 'not provided',
      linkedin: formData.linkedin || 'not provided',
      socials: formData.socials || 'not provided',
      met: formData.met || 'not provided',
      beta: formData.beta ? 'Yes' : 'No',
      network_opt_in: formData.network_opt_in ? 'Yes' : 'No',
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
      console.error('Lead exchange failed:', err);
      setSubmitError('Something went wrong — try again');
    } finally {
      setIsSubmitting(false);
    }
  };

  const navigateToBetaSignup = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab('card');
    // Scroll and focus on email input after tab switch completes
    setTimeout(() => {
      const formSection = document.getElementById('form-wrapper');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
      }
      if (emailInputRef.current) {
        emailInputRef.current.focus();
      }
    }, 100);
  };

  return (
    <BrandShell showNav={true} showFooter={true} activeNavTab="card" className="bg-softYellow/30">
      
      {/* Dynamic Tab Selector sticky to screen */}
      <div className="sticky top-[61px] z-40 bg-softYellow/95 border-b border-ink/10 backdrop-blur-md">
        <div className="max-w-md mx-auto flex w-full" role="tablist">
          <button 
            role="tab"
            aria-selected={activeTab === 'card'}
            aria-controls="panel-card"
            id="tab-card"
            onClick={() => setActiveTab('card')}
            className={`flex-1 font-bold text-sm tracking-wide uppercase py-4 border-b-2 text-center transition-premium ${
              activeTab === 'card' 
                ? 'border-ink text-ink' 
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            My Card
          </button>
          <button 
            role="tab"
            aria-selected={activeTab === 'vast'}
            aria-controls="panel-vast"
            id="tab-vast"
            onClick={() => setActiveTab('vast')}
            className={`flex-1 font-bold text-sm tracking-wide uppercase py-4 border-b-2 text-center transition-premium ${
              activeTab === 'vast' 
                ? 'border-ink text-ink' 
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            About Vast
          </button>
        </div>
      </div>

      {/* ══ PANEL: MY CARD ══ */}
      {activeTab === 'card' && (
        <div id="panel-card" className="px-4 py-8 max-w-md mx-auto w-full transition-premium animate-fade-in">
          
          {/* Header branding strip */}
          <div className="flex flex-col items-center text-center mb-6">
            <p className="text-[10px] font-bold tracking-widest uppercase text-muted mb-3">
              We met at Ethics in Action
            </p>
            <div className="w-14 h-14 rounded-xl bg-ink flex items-center justify-center font-black text-vastYellow tracking-tighter shadow-sm mb-2.5">
              <span>VAST</span>
            </div>
            <p className="text-[10px] font-bold tracking-widest uppercase text-muted">
              AI-powered infrastructure for vegan life and animal advocacy
            </p>
          </div>

          {/* Core Contact Card */}
          <div className="bg-offWhite rounded-2xl border border-ink/5 p-6 mb-4 shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-24 h-24 rounded-full shrink-0 overflow-hidden" style={{ boxShadow: '0 0 0 2.5px #FFCC00, 0 0 0 5px #0F172A, 0 0 0 6.5px rgba(255,204,0,0.25)' }}>
                <img
                  src="/steven-profile.jpg"
                  alt="Steven Muratcea"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div>
                <h2 className="font-black text-xl tracking-tight leading-tight text-ink">
                  Steven Muratcea
                </h2>
                <p className="text-xs text-muted leading-relaxed mt-0.5">
                  Building Vast &nbsp;&middot;&nbsp; Founder, No Low Studio
                  <br />
                  London, Ontario &bull; Toronto
                </p>
              </div>
            </div>

            {/* Contact Details Stack */}
            <div className="flex flex-col gap-1">
              {/* Email link */}
              <a href="mailto:steven@nolow.life" className="flex items-center gap-3 py-2 text-ink hover:text-vastYellow transition-premium">
                <div className="w-8 h-8 rounded bg-softYellow flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 text-ink">
                    <rect x="1" y="3" width="14" height="10" rx="2" />
                    <path d="M1 5l7 5 7-5" />
                  </svg>
                </div>
                <div className="overflow-hidden">
                  <span className="block text-[10px] font-bold tracking-wider uppercase text-muted leading-none mb-1">Email</span>
                  <span className="block text-sm font-bold truncate">steven@nolow.life</span>
                </div>
              </a>

              {/* LinkedIn link */}
              <a href="https://www.linkedin.com/in/smuratcea/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-2 text-ink hover:text-vastYellow transition-premium">
                <div className="w-8 h-8 rounded bg-softYellow flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 text-ink">
                    <rect x="1" y="1" width="14" height="14" rx="2" />
                    <path d="M5 7v5M5 5v.01M8 12V9a2 2 0 0 1 4 0v3M8 7v5" />
                  </svg>
                </div>
                <div className="overflow-hidden">
                  <span className="block text-[10px] font-bold tracking-wider uppercase text-muted leading-none mb-1">LinkedIn</span>
                  <span className="block text-sm font-bold truncate">in/smuratcea</span>
                </div>
              </a>

              {/* Vast Website */}
              <a href="https://vast.nolow.life" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-2 text-ink hover:text-vastYellow transition-premium">
                <div className="w-8 h-8 rounded bg-softYellow flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 text-ink">
                    <circle cx="8" cy="8" r="6" />
                    <path d="M8 2a9 9 0 0 1 0 12M8 2a9 9 0 0 0 0 12M2 8h12" />
                  </svg>
                </div>
                <div className="overflow-hidden">
                  <span className="block text-[10px] font-bold tracking-wider uppercase text-muted leading-none mb-1">Vast Website</span>
                  <span className="block text-sm font-bold truncate">vast.nolow.life</span>
                </div>
              </a>

              {/* Phone link */}
              <a href="tel:+15194968341" className="flex items-center gap-3 py-2 text-ink hover:text-vastYellow transition-premium">
                <div className="w-8 h-8 rounded bg-softYellow flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 text-ink">
                    <path d="M1.5 2.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1l-1.2 1.2a10 10 0 0 0 4.5 4.5L10 10a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1 12 12 0 0 1-11.5-11.5" />
                  </svg>
                </div>
                <div className="overflow-hidden">
                  <span className="block text-[10px] font-bold tracking-wider uppercase text-muted leading-none mb-1">Phone</span>
                  <span className="block text-sm font-bold truncate">+1 (519) 496-8341</span>
                </div>
              </a>

              {/* WhatsApp & Telegram row */}
              <div className="flex gap-2 w-full py-2 mb-2">
                <a 
                  href="https://wa.me/15194968341" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366]/20 font-bold rounded-xl text-xs transition-premium"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M12.004 2c-5.518 0-9.996 4.477-9.996 9.995 0 1.764.459 3.486 1.332 5.006L2 22l5.148-1.348a9.92 9.92 0 004.856 1.258c5.517 0 9.995-4.477 9.995-9.995C22 6.477 17.521 2 12.004 2zm0 1.662c4.602 0 8.333 3.73 8.333 8.333 0 4.602-3.731 8.333-8.333 8.333-1.566 0-3.089-.434-4.409-1.252l-.316-.197-3.063.803.818-2.985-.216-.344a8.28 8.28 0 01-1.153-4.361c0-4.603 3.731-8.333 8.333-8.333zm-3.666 4.685c-.137 0-.361.051-.55.257-.189.206-.723.707-.723 1.724 0 1.018.74 2.003.842 2.141.103.137 1.455 2.221 3.525 3.115.492.213.876.34 1.176.435.495.158.945.135 1.3.083.397-.059 1.218-.498 1.39-.979.172-.481.172-.894.12-1-.051-.106-.189-.172-.395-.275-.207-.103-1.218-.601-1.408-.67-.189-.068-.327-.103-.464.103-.137.206-.533.67-.654.808-.12.137-.24.155-.447.051-.206-.103-.872-.321-1.661-1.025-.613-.547-1.028-1.222-1.148-1.428-.12-.206-.013-.318.09-.42.093-.093.206-.24.31-.361.103-.12.137-.206.206-.344.069-.137.034-.258-.017-.361-.051-.103-.464-1.118-.636-1.531-.168-.405-.339-.349-.464-.355z"/>
                  </svg>
                  WhatsApp
                </a>
                <a 
                  href="https://t.me/+15194968341" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-[#0088cc]/10 text-[#0088cc] hover:bg-[#0088cc]/20 font-bold rounded-xl text-xs transition-premium"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.11.02-1.93 1.23-5.46 3.62-.51.35-.98.53-1.39.51-.46-.01-1.35-.26-2.01-.48-.81-.27-1.46-.42-1.4-.88.03-.24.36-.49.99-.75 3.88-1.69 6.46-2.8 7.74-3.32 3.69-1.5 4.45-1.76 4.95-1.77.11 0 .36.03.52.16.14.12.18.28.2.45-.02.07-.02.19-.03.22z"/>
                  </svg>
                  Telegram
                </a>
              </div>

              {/* 💡 Prominent "About Vast" Link */}
              <Link 
                to="/vast"
                className="mt-2 w-full flex items-center justify-between p-3 bg-vastYellow/10 border border-vastYellow/30 hover:bg-vastYellow/15 text-ink rounded-xl text-xs font-bold transition-premium group"
              >
                <div className="flex items-center gap-2">
                  <span className="animate-pulse relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vastYellow opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-vastYellow"></span>
                  </span>
                  <span>💡 Discover Vast — What we are building</span>
                </div>
                <span className="text-base leading-none opacity-60 group-hover:opacity-100 transition-premium">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Save Card Downloader Trigger */}
          <button 
            onClick={handleDownloadContact}
            className="w-full bg-ink text-vastYellow font-black text-center py-4 px-6 rounded-xl text-base hover:opacity-95 hover:-translate-y-[1px] transition-premium shadow-sm hover:shadow-md tactile-press"
          >
            Save Steven to Contacts
          </button>
          
          <p className="text-[11px] text-center text-muted mt-2 mb-6">
            Downloads a contact card · Works on iPhone & Android
          </p>

          {/* 💡 Help Alert: Exactly what happens when clicking Save */}
          {downloadSuccess && (
            <div className="bg-vastYellow/10 border border-vastYellow/30 p-4 rounded-xl mb-6 text-xs text-ink animate-fade-in">
              <div className="flex gap-2.5">
                <span className="text-base leading-none">📲</span>
                <div>
                  <p className="font-black mb-1">To save to your phone:</p>
                  <ul className="list-disc pl-4 space-y-1 text-[11px] leading-relaxed">
                    <li><strong>iPhone (iOS):</strong> Tap the downloaded file in Safari, then tap the top-right share icon and choose <strong>"Save to Contacts"</strong> (or open the downloaded file directly and tap <strong>"Create New Contact"</strong>).</li>
                    <li><strong>Android:</strong> Pull down your notifications, tap the downloaded <code>Steven_Muratcea.vcf</code> file, and select <strong>"Save"</strong>.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}



          {/* Quick share options */}
          <div className="mb-6">
            <p className="text-[10px] font-bold tracking-widest uppercase text-muted text-center mb-3">
              Or share your info back instantly
            </p>
            
            <div className="flex flex-col gap-3">
              {/* Quick Email compose trigger */}
              <a 
                href="mailto:steven@nolow.life?subject=My contact info — AVA Summit&body=Hi Steven,%0A%0AHere's my info:%0AName: %0APhone: %0ALinkedIn: %0A%0ALooking forward to staying in touch!"
                className="flex items-center gap-4 p-4 bg-offWhite border border-ink/5 rounded-2xl hover:border-vastYellow/30 transition-premium shadow-sm hover:shadow-md"
              >
                <div className="w-9 h-9 rounded bg-softYellow flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4 text-ink">
                    <rect x="2" y="3" width="14" height="12" rx="2" />
                    <path d="M2 6l7 5 7-5" />
                  </svg>
                </div>
                <div className="text-left">
                  <span className="block text-xs font-bold text-ink leading-tight">Quick Email Exchange</span>
                  <span className="block text-[10px] text-muted mt-1 leading-tight">
                    Open a pre-filled email to send Steven your details in one tap
                  </span>
                </div>
              </a>
            </div>
          </div>
 
          {/* Form divider */}
          <div className="flex items-center gap-3 mb-6" aria-hidden="true">
            <div className="flex-1 h-[0.5px] bg-ink/10" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-muted">
              Or drop your details below
            </span>
            <div className="flex-1 h-[0.5px] bg-ink/10" />
          </div>

          {/* lead ingestion form card */}
          <div id="form-wrapper" className="relative">
            {!submitSuccess ? (
              <div className="bg-offWhite rounded-2xl border border-ink/5 p-6 shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
                <div className="mb-5">
                  <h3 className="font-black text-xl tracking-tight text-ink mb-1">
                    Send me your contact card
                  </h3>
                  <div className="bg-softYellow/15 border border-vastYellow/25 rounded-xl p-3 mt-2 text-[11px] text-ink leading-relaxed">
                    📬 <strong>Instant Inbox Relay:</strong> Your details go straight to Steven's inbox.
                    <br className="mb-1" />
                    💼 <strong>AVA context:</strong> If you run, support, or know a sanctuary, organization, campaign, vegan business, or service Vast should help people discover, drop it below. These early notes help shape the platform.
                  </div>
                </div>

                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="s-name" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                      Full name <span className="text-vastYellow font-black">*</span>
                    </label>
                    <input 
                      type="text" 
                      id="s-name"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="bg-softYellow/25 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="s-email" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                      Email <span className="text-vastYellow font-black">*</span>
                    </label>
                    <input 
                      type="email" 
                      id="s-email"
                      ref={emailInputRef}
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-softYellow/25 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="s-phone" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                      Phone <span className="text-[9px] font-normal lowercase opacity-60">(optional)</span>
                    </label>
                    <input 
                      type="tel" 
                      id="s-phone"
                      placeholder="+1 (416) 555-0100"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-softYellow/25 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20"
                    />
                  </div>

                  {/* LinkedIn field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="s-linkedin" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                      LinkedIn Name or URL <span className="text-[9px] font-normal lowercase opacity-60">(optional)</span>
                    </label>
                    <input 
                      type="text" 
                      id="s-linkedin"
                      placeholder="e.g. Steven Muratcea or linkedin.com/in/smuratcea"
                      value={formData.linkedin}
                      onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                      className="bg-softYellow/25 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20"
                    />
                  </div>

                  {/* Other Socials field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="s-socials" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                      Other Social Media <span className="text-[9px] font-normal lowercase opacity-60">(optional)</span>
                    </label>
                    <input 
                      type="text" 
                      id="s-socials"
                      placeholder="Instagram handle, Telegram, Twitter handle…"
                      value={formData.socials}
                      onChange={(e) => setFormData({...formData, socials: e.target.value})}
                      className="bg-softYellow/25 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20"
                    />
                  </div>

                  {/* Met field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="s-met" className="text-[10px] font-bold tracking-wider uppercase text-muted">
                      AVA note or organization to remember <span className="text-[9px] font-normal lowercase opacity-60">(optional)</span>
                    </label>
                    <input 
                      type="text" 
                      id="s-met"
                      placeholder="Where we met, or one org/campaign/business Vast should help people discover"
                      value={formData.met}
                      onChange={(e) => setFormData({...formData, met: e.target.value})}
                      className="bg-softYellow/25 border border-ink/10 rounded-xl px-4 py-3 text-ink placeholder-ink/30 font-bold focus:border-vastYellow focus:ring-2 focus:ring-vastYellow/20"
                    />
                  </div>

                  {/* Consent option 1 (Beta) */}
                  <div className="flex items-start gap-2.5 py-1.5 select-none group">
                    <input 
                      type="checkbox" 
                      id="s-beta"
                      checked={formData.beta}
                      onChange={(e) => setFormData({...formData, beta: e.target.checked})}
                      className="w-5 h-5 rounded border border-ink/20 shrink-0 cursor-pointer mt-0.5 accent-ink focus:ring-0"
                      style={{ appearance: 'checkbox', WebkitAppearance: 'checkbox' }}
                    />
                    <label htmlFor="s-beta" className="text-xs text-ink leading-tight font-bold cursor-pointer flex-1">
                      Add me to the Vast closed-beta list
                    </label>
                  </div>

                  {/* Consent option 2 (Network) */}
                  <div className="flex items-start gap-2.5 py-1.5 select-none group">
                    <input 
                      type="checkbox" 
                      id="s-network"
                      checked={formData.network_opt_in}
                      onChange={(e) => setFormData({...formData, network_opt_in: e.target.checked})}
                      className="w-5 h-5 rounded border border-ink/20 shrink-0 cursor-pointer mt-0.5 accent-ink focus:ring-0"
                      style={{ appearance: 'checkbox', WebkitAppearance: 'checkbox' }}
                    />
                    <label htmlFor="s-network" className="text-xs text-ink leading-tight cursor-pointer flex-1">
                      I'm open to being included in a private opt-in AVA vegan network list. Email and phone stay private.
                    </label>
                  </div>



                  {/* Submit button with tactile spring feel */}
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={`w-full font-black text-center py-4 px-6 rounded-xl text-base transition-premium shadow-sm tactile-press ${
                      submitError 
                        ? 'bg-red-50 border border-red-200 text-red-700'
                        : 'bg-vastYellow text-ink hover:opacity-95'
                    }`}
                  >
                    {isSubmitting 
                      ? 'Sending…' 
                      : submitError 
                        ? 'Something went wrong — try again' 
                        : 'Send it back'
                    }
                  </button>

                  {/* Graceful Fallback Anchor */}
                  {submitError && (
                    <p className="text-center text-xs text-muted mt-2">
                      Or email directly:{' '}
                      <a 
                        href={`mailto:steven@nolow.life?subject=Contact Info — AVA Summit&body=Hi Steven,%0A%0AMy name is ${formData.name}. Let's connect!`} 
                        className="text-ink font-bold hover:underline"
                      >
                        steven@nolow.life
                      </a>
                    </p>
                  )}
                </form>
              </div>
            ) : (
              /* Success card state: hides form and informs user */
              <div className="bg-ink text-offWhite rounded-2xl p-8 text-center shadow-lg border border-white/5 animate-fade-in" role="alert">
                <div className="w-12 h-12 rounded-full bg-vastYellow text-ink mx-auto flex items-center justify-center mb-4">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h4 className="font-black text-xl tracking-tight mb-2">
                  Got it.
                </h4>
                <p className="text-xs text-offWhite/60 leading-relaxed">
                  I'll email you from <span className="text-vastYellow font-bold">steven@nolow.life</span> within 48 hours.
                  <br />
                  Reply with one organization, sanctuary, campaign, or vegan business Vast should help people discover.
                </p>
              </div>
            )}
          </div>
          {/* Share / Forward Card Action at the very bottom */}
          <div className="mt-8 mb-4">
            <p className="text-[10px] font-bold tracking-widest uppercase text-muted text-center mb-3">
              Want to share Steven's contact page?
            </p>
            <button 
              onClick={handleNativeShare}
              className="w-full flex items-center gap-4 p-4 bg-offWhite border border-ink/5 rounded-2xl hover:border-vastYellow/30 transition-premium shadow-sm hover:shadow-md select-none group"
            >
              <div className="w-9 h-9 rounded bg-softYellow flex items-center justify-center shrink-0">
                <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4 text-ink">
                  <circle cx="14" cy="4" r="2" />
                  <circle cx="14" cy="14" r="2" />
                  <circle cx="4" cy="9" r="2" />
                  <path d="M6 8l6-3M6 10l6 3" />
                </svg>
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold text-ink leading-tight">
                  {copiedLink ? 'Link Copied to Clipboard!' : "Share Steven's Card"}
                </span>
                <span className="block text-[10px] text-muted mt-1 leading-tight">
                  Send Steven's contact page to a friend or colleague over text, email, or other apps
                </span>
              </div>
            </button>
          </div>

          <div className="text-center mt-8">
            <a 
              href="https://vast.nolow.life" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[11px] font-bold text-muted hover:text-ink transition-premium"
            >
              vast.nolow.life
            </a>
            <p className="text-[10px] text-muted/50 mt-1 leading-normal">
              First access list opened at AVA Summit 2026.
              <br />
              This page does not track you.
            </p>
          </div>

        </div>
      )}

      {/* ══ PANEL: ABOUT VAST ══ */}
      {activeTab === 'vast' && (
        <div id="panel-vast" className="max-w-md mx-auto w-full transition-premium animate-fade-in pb-12">
          
          {/* Pitch Hero Panel */}
          <div className="bg-charcoal text-offWhite px-6 py-12 relative overflow-hidden text-center">
            {/* Embedded atmospheric technical grid background layer */}
            <div className="absolute inset-0 pointer-events-none technical-grid-dark opacity-40" />
            
            <div className="relative z-10">
              <div className="flex flex-col items-center mb-6">
                <span className="font-black text-4xl tracking-tighter leading-none text-offWhite select-none">
                  Vast
                </span>
                <div className="h-[2px] bg-vastYellow w-14 rounded-full mt-2" />
                <span className="text-[10px] font-bold tracking-widest uppercase text-offWhite/45 mt-2">
                  Vegan, simplified
                </span>
              </div>

              <div className="flex flex-col gap-1.5 mt-6">
                <p className="text-lg font-black text-vastYellow leading-none">Vast is fast.</p>
                <p className="text-lg font-black text-offWhite/60 leading-none">Vast is honest.</p>
                <p className="text-lg font-black text-offWhite/40 leading-none">Vast is kind.</p>
                <p className="text-lg font-black text-offWhite/20 leading-none">Vast is yours.</p>
              </div>
            </div>
          </div>

          {/* Overview sections */}
          <div className="px-6 py-8 flex flex-col gap-8 border-b border-ink/5">
            <div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-muted">What it is</span>
              <h3 className="font-black text-xl tracking-tight text-ink mt-1.5 mb-2.5 leading-tight">
                One assistant. A whole vegan life.
              </h3>
              <p className="text-sm text-ink/75 leading-relaxed">
                Vast is the vegan assistant for everything. Find places, track nutrition, get answers — all in one app, built by someone who actually lives this way.
              </p>
              <p className="text-sm text-ink/75 leading-relaxed mt-2.5">
                Complete with intuitive nutrition dashboards, personalized coaching, and wellness resources — all rooted in peer-reviewed scientific evidence.
              </p>
            </div>

            {/* Core features block */}
            <div className="flex flex-col gap-4 mt-2">
              {/* Find */}
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded bg-vastYellow flex items-center justify-center shrink-0 mt-0.5">
                  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-ink">
                    <circle cx="8" cy="8" r="5" />
                    <path d="m12 12 3 3" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-black text-sm text-ink tracking-tight">Find</h4>
                  <p className="text-xs text-muted leading-relaxed mt-0.5">
                    Vegan places, businesses, products, events, sanctuaries — all verified, all nearby.
                  </p>
                </div>
              </div>

              {/* Ask */}
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded bg-vastYellow flex items-center justify-center shrink-0 mt-0.5">
                  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-ink">
                    <path d="M14 2H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Z" />
                    <path d="M6 6h6M6 9h6M6 12h4" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-black text-sm text-ink tracking-tight">Ask</h4>
                  <p className="text-xs text-muted leading-relaxed mt-0.5">
                    Recipes, menu scans, ingredient checks, ethical debates — the stuff you'd rather not Google.
                  </p>
                </div>
              </div>

              {/* Do */}
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded bg-vastYellow flex items-center justify-center shrink-0 mt-0.5">
                  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-ink">
                    <rect x="2" y="3" width="14" height="13" rx="2" />
                    <path d="M6 2v2M12 2v2M2 8h14" />
                    <path d="M6 12h.01M9 12h.01M12 12h.01" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-black text-sm text-ink tracking-tight">Do</h4>
                  <p className="text-xs text-muted leading-relaxed mt-0.5">
                    Meal plans, reminders, trip prep, and eventually your whole daily routine — plant-powered.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Premium animal-first values strip */}
          <div className="bg-charcoal text-offWhite px-6 py-10">
            <span className="text-[10px] font-bold tracking-wider uppercase text-offWhite/30">
              What we stand for
            </span>
            
            <div className="flex flex-col gap-6 mt-4">
              <div className="border-b border-vastYellow/10 pb-4">
                <span className="block text-[9px] font-bold tracking-widest uppercase text-vastYellow leading-none mb-1">
                  Evidence-first
                </span>
                <p className="font-serif-custom italic text-base text-offWhite/80 leading-relaxed">
                  "Rooted in peer-reviewed evidence, not wellness influencers."
                </p>
              </div>

              <div className="border-b border-vastYellow/10 pb-4">
                <span className="block text-[9px] font-bold tracking-widest uppercase text-vastYellow leading-none mb-1">
                  Animal-first
                </span>
                <p className="font-serif-custom italic text-base text-offWhite/80 leading-relaxed">
                  "Built for animals, people, and the planet."
                </p>
              </div>

              <div className="border-b border-vastYellow/10 pb-4">
                <span className="block text-[9px] font-bold tracking-widest uppercase text-vastYellow leading-none mb-1">
                  Abundance mindset
                </span>
                <p className="font-serif-custom italic text-base text-offWhite/80 leading-relaxed">
                  "More flavor, more places, more freedom. Never a lecture."
                </p>
              </div>

              <div>
                <span className="block text-[9px] font-bold tracking-widest uppercase text-vastYellow leading-none mb-1">
                  Designed to give back
                </span>
                <p className="font-serif-custom italic text-base text-offWhite/80 leading-relaxed">
                  "A portion of every paid subscription goes directly to vegan advocacy and animal rescue."
                </p>
              </div>
            </div>
          </div>

          {/* Founder block */}
          <div className="px-6 py-8 border-b border-ink/5">
            <span className="text-[10px] font-bold tracking-wider uppercase text-muted">Who built it</span>
            
            <div className="flex gap-4 items-center mt-3 mb-4">
              <div className="w-14 h-14 rounded-full shrink-0 overflow-hidden border-2 border-vastYellow shadow-sm">
                <img
                  src="/steven-profile.jpg"
                  alt="Steven Muratcea"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div>
                <h3 className="font-black text-lg tracking-tight text-ink leading-tight">
                  Steven Muratcea
                </h3>
                <p className="text-xs text-muted font-bold">Founder of Vast</p>
              </div>
            </div>

            <p className="text-sm text-ink/75 leading-relaxed">
              I'm Steven — a vegan dad based in London, Ontario, who frequently spends time in Toronto. Some weeks living ethically feels effortless. Other weeks it's three apps, four tabs, and a low hum of "wait, is this actually vegan?"
            </p>
            <p className="text-sm text-ink/75 leading-relaxed mt-2.5">
              I spent years in tech, taught myself to build, and I'm using every tool I have to make one calm, honest place for ethical living. Solo-built. Partnership-minded from day one.
            </p>
          </div>

          {/* Teaser CTA back to card form */}
          <div className="px-6 py-8">
            <button 
              onClick={navigateToBetaSignup}
              className="w-full bg-ink text-vastYellow font-black text-center py-4 px-6 rounded-xl text-base hover:opacity-95 hover:-translate-y-[1px] transition-premium shadow-sm hover:shadow-md tactile-press"
            >
              Join the closed beta &rarr;
            </button>
            <p className="text-[11px] text-center text-muted mt-2">
              Summer 2026 · AVA Summit attendees get first beta slots.
            </p>
          </div>

        </div>
      )}

    </BrandShell>
  );
};
