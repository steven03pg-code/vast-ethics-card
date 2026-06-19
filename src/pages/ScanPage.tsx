import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { BrandShell } from '../components/BrandShell';

export const ScanPage: React.FC = () => {
  const [isBright, setIsBright] = useState(false);
  const [isBig, setIsBig] = useState(false);
  const [copied, setCopied] = useState(false);
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Dynamically resolve target URL so it works seamlessly on localhost, Cloudflare, and custom domains
  const targetUrl = import.meta.env.VITE_CARD_URL || `${window.location.origin}/card`;
  const displayDomain = targetUrl.replace(/^https?:\/\//, '');

  // Draw QR code on mount or when theme changes
  useEffect(() => {
    if (canvasRef.current) {
      // Adjust QR code colors based on light vs dark mode for maximum contrast
      const darkColor = '#0F172A'; // Ink
      const lightColor = '#FAFAF7'; // Off-White
      
      QRCode.toCanvas(
        canvasRef.current,
        targetUrl,
        {
          width: 220,
          margin: 1,
          color: {
            dark: darkColor,
            light: lightColor,
          },
          errorCorrectionLevel: 'H',
        },
        (error) => {
          if (error) {
            console.error('QR rendering error:', error);
          }
        }
      );
    }
  }, [targetUrl, isBright]);

  // Screen Wake Lock API management to keep phone awake during networking
  useEffect(() => {
    let wakeLock: any = null;

    const requestWakeLock = async () => {
      try {
        if ('wakeLock' in navigator) {
          wakeLock = await (navigator as any).wakeLock.request('screen');
          setWakeLockActive(true);
          
          wakeLock.addEventListener('release', () => {
            setWakeLockActive(false);
          });
        }
      } catch (err) {
        console.warn('Screen Wake Lock could not be acquired:', err);
      }
    };

    requestWakeLock();

    // Re-acquire lock if tab changes visibility (e.g. phone was locked/unlocked)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        requestWakeLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (wakeLock) {
        wakeLock.release().catch(() => {});
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      // Fallback
      window.location.href = targetUrl;
    }
  };

  return (
    <BrandShell showNav={true} showFooter={false} activeNavTab="scan" isDarkTheme={!isBright}>
      {/* Glare-combatting float button with subtle helper tooltip */}
      <div className="fixed top-20 right-4 z-50 flex items-center gap-2">
        <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded border backdrop-blur ${
          isBright 
            ? 'bg-ink/5 border-ink/10 text-muted' 
            : 'bg-white/5 border-white/10 text-white/50'
        }`}>
          Outdoors? Tap sun.
        </span>
        <button
          onClick={() => setIsBright(!isBright)}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-premium tactile-press border ${
            isBright 
              ? 'bg-ink/5 border-ink/15 text-ink hover:bg-ink/10' 
              : 'bg-white/5 border-white/15 text-vastYellow hover:bg-white/10'
          }`}
          aria-label="Toggle bright mode for outdoor sunlight"
          title="Bright mode"
        >
          {isBright ? (
            // Moon icon for dark mode toggle
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
            </svg>
          ) : (
            // Sun icon for bright mode toggle
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
            </svg>
          )}
        </button>
      </div>

      <div className="flex flex-col items-center justify-between min-h-[calc(100dvh-64px)] px-6 py-10 max-w-md mx-auto w-full relative z-10">
        
        {/* HEADER BRAND BLOCK */}
        <div className="flex flex-col items-center gap-2 text-center mt-2">
          <div className="w-12 h-12 rounded-xl bg-vastYellow flex items-center justify-center font-black tracking-tighter text-ink shadow-sm">
            <span>VAST</span>
          </div>
          <h1 className={`font-black text-2xl tracking-tight leading-none mt-2 transition-colors duration-200 ${
            isBright ? 'text-ink' : 'text-offWhite'
          }`}>
            Steven Muratcea
          </h1>
          <p className={`text-[11px] font-bold tracking-widest uppercase transition-colors duration-200 ${
            isBright ? 'text-muted' : 'text-offWhite/40'
          }`}>
            Building Vast &nbsp;&middot;&nbsp; AVA Summit 2026
          </p>
        </div>

        {/* QR RENDER FRAME CONTAINER */}
        <div className="flex flex-col items-center gap-6 my-auto justify-center w-full">
          <div 
            className={`relative p-5 bg-offWhite rounded-3xl transition-premium duration-300 ${
              isBig ? 'scale-[1.18]' : 'scale-100'
            } ${
              isBright 
                ? 'shadow-[0_20px_50px_rgba(15,23,42,0.12)] border border-ink/10' 
                : 'shadow-[0_24px_64px_rgba(0,0,0,0.65)] border border-vastYellow/25'
            }`}
          >
            {/* Elegant glowing corner bracket accents */}
            <div className="absolute -top-[2px] -left-[2px] w-6 h-6 border-t-4 border-l-4 border-vastYellow rounded-tl-lg" />
            <div className="absolute -bottom-[2px] -right-[2px] w-6 h-6 border-b-4 border-r-4 border-vastYellow rounded-br-lg" />
            
            <div className="relative w-[220px] h-[220px] rounded-xl overflow-hidden flex items-center justify-center bg-offWhite">
              <canvas ref={canvasRef} width="220" height="220" className="block" />
              
              {/* Central high-contrast branding logo overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-ink flex items-center justify-center border-2 border-offWhite shadow-md">
                <span className="font-black text-[10px] text-vastYellow tracking-tighter">VAST</span>
              </div>
            </div>
          </div>

          <p className={`text-sm font-bold tracking-wide transition-colors duration-200 ${
            isBright ? 'text-muted' : 'text-offWhite/50'
          }`}>
            {displayDomain}
          </p>

          {/* Action Row */}
          <div className="flex items-center gap-2">
            <button 
              onClick={handleCopy}
              className={`text-xs font-bold tracking-wider uppercase px-4 py-2.5 rounded-full transition-premium border tactile-press ${
                isBright 
                  ? 'bg-ink/5 border-ink/10 text-muted hover:bg-ink/10' 
                  : 'bg-white/5 border-white/10 text-offWhite/80 hover:bg-white/10'
              }`}
            >
              {copied ? 'Copied' : 'Copy link'}
            </button>
            <button 
              onClick={() => setIsBig(!isBig)}
              className={`text-xs font-bold tracking-wider uppercase px-4 py-2.5 rounded-full transition-premium border tactile-press ${
                isBright 
                  ? 'bg-ink/5 border-ink/10 text-muted hover:bg-ink/10' 
                  : 'bg-white/5 border-white/10 text-offWhite/80 hover:bg-white/10'
              }`}
            >
              {isBig ? 'Normal size' : 'Bigger QR'}
            </button>
          </div>

          {/* Dynamic Active Status Dots */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vastYellow opacity-75"></span>
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                wakeLockActive ? 'bg-vastYellow' : 'bg-amber-400'
              }`}></span>
            </span>
            <p className={`text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${
              isBright ? 'text-ink' : 'text-vastYellow/80'
            }`}>
              {wakeLockActive ? 'Display Locked Awake · active' : 'QR Active'}
            </p>
          </div>
        </div>

        {/* BOTTOM SCAN HELPER PROMPTS */}
        <div className="flex flex-col items-center gap-2 w-full mt-4">
          <p className={`font-black text-lg text-center transition-colors duration-200 ${
            isBright ? 'text-ink' : 'text-vastYellow'
          }`}>
            Point your camera here.
          </p>
          
          <div className="flex items-center gap-3 w-full justify-center">
            <div className={`h-[1px] w-12 ${isBright ? 'bg-ink/15' : 'bg-white/15'}`} />
            <span className={`text-[11px] font-bold tracking-wider uppercase ${
              isBright ? 'text-muted' : 'text-white/35'
            }`}>
              scan to connect
            </span>
            <div className={`h-[1px] w-12 ${isBright ? 'bg-ink/15' : 'bg-white/15'}`} />
          </div>
        </div>

        {/* ACTION CTA FOR VISITORS WITHOUT CAMERA */}
        <div className="flex flex-col items-center gap-3 w-full mt-6">
          <Link 
            to="/card" 
            className="w-full bg-vastYellow text-ink font-black text-center py-4 px-6 rounded-xl text-base hover:opacity-95 hover:-translate-y-[1px] transition-premium shadow-sm hover:shadow-md tactile-press"
          >
            Open my card &rarr;
          </Link>
          
          <p className={`text-[10px] text-center leading-normal transition-colors duration-200 ${
            isBright ? 'text-muted' : 'text-white/20'
          }`}>
            Vast is in closed beta &nbsp;&middot;&nbsp; London & Toronto &nbsp;&middot;&nbsp; Summer 2026
          </p>
        </div>

      </div>
    </BrandShell>
  );
};
