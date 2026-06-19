import React from 'react';
import { Link } from 'react-router-dom';

interface BrandShellProps {
  children: React.ReactNode;
  showNav?: boolean;
  showFooter?: boolean;
  activeNavTab?: 'scan' | 'card' | 'vast' | null;
  className?: string;
  isDarkTheme?: boolean;
}

export const BrandShell: React.FC<BrandShellProps> = ({
  children,
  showNav = true,
  showFooter = true,
  activeNavTab = null,
  className = '',
  isDarkTheme = false,
}) => {
  return (
    <div className={`min-h-[100dvh] flex flex-col relative overflow-x-hidden font-sans-custom ${
      isDarkTheme ? 'bg-ink text-offWhite' : 'bg-offWhite text-ink'
    }`}>
      {/* Fixed atmosphere technical grid depth overlay to prevent repaints on scroll */}
      <div 
        className={`fixed inset-0 pointer-events-none z-0 ${
          isDarkTheme ? 'technical-grid-dark' : 'technical-grid'
        }`} 
        aria-hidden="true"
      />

      {/* Top Navbar */}
      {showNav && (
        <nav className={`sticky top-0 z-50 w-full backdrop-blur-md transition-all duration-200 border-b ${
          isDarkTheme 
            ? 'bg-ink/80 border-white/10 text-offWhite' 
            : 'bg-softYellow/90 border-ink/10 text-ink'
        } px-4 py-3 md:px-8`}>
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link to="/vast" className="flex items-center gap-2.5 group">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-black tracking-tighter transition-premium tactile-press ${
                isDarkTheme ? 'bg-vastYellow text-ink' : 'bg-ink text-vastYellow'
              }`}>
                <span>VAST</span>
              </div>
              <span className="font-extrabold text-xl tracking-tight select-none">
                Vast
              </span>
            </Link>

            {/* Quick mini-app links to bind our routes into a unified experience */}
            <div className="flex items-center gap-2 md:gap-4">
              <Link 
                to="/scan" 
                className={`text-xs md:text-sm font-bold tracking-tight px-3 py-1.5 rounded-lg transition-premium ${
                  activeNavTab === 'scan' 
                    ? (isDarkTheme ? 'bg-vastYellow/20 text-vastYellow' : 'bg-ink/10 text-ink')
                    : 'text-muted hover:text-ink'
                }`}
              >
                Scan Code
              </Link>
              <Link 
                to="/card" 
                className={`text-xs md:text-sm font-bold tracking-tight px-3 py-1.5 rounded-lg transition-premium ${
                  activeNavTab === 'card' 
                    ? (isDarkTheme ? 'bg-vastYellow/20 text-vastYellow' : 'bg-ink/10 text-ink')
                    : 'text-muted hover:text-ink'
                }`}
              >
                My Card
              </Link>
              <Link 
                to="/vast" 
                className={`text-xs md:text-sm font-bold tracking-tight px-3 py-1.5 rounded-lg transition-premium ${
                  activeNavTab === 'vast' 
                    ? (isDarkTheme ? 'bg-vastYellow/20 text-vastYellow' : 'bg-ink/10 text-ink')
                    : 'text-muted hover:text-ink'
                }`}
              >
                About Vast
              </Link>
              <a 
                href="/vast#join" 
                className="bg-vastYellow text-ink text-xs md:text-sm font-extrabold tracking-tight px-4 py-2 rounded-full hover:opacity-95 transition-premium shadow-sm hover:shadow-md tactile-press"
              >
                Join Beta
              </a>
            </div>
          </div>
        </nav>
      )}

      {/* Main Content Area */}
      <main className={`flex-grow relative z-10 w-full ${className}`}>
        {children}
      </main>

      {/* Shared Footer */}
      {showFooter && (
        <footer className={`relative z-10 py-10 px-6 border-t ${
          isDarkTheme 
            ? 'bg-charcoal border-white/5 text-offWhite/80' 
            : 'bg-charcoal text-offWhite/90 border-ink/10'
        }`}>
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-7 h-7 rounded bg-vastYellow flex items-center justify-center font-black text-[9px] text-ink tracking-tighter">
                  <span>VAST</span>
                </div>
                <span className="font-extrabold text-lg text-offWhite tracking-tight">Vast</span>
              </div>
              <p className="text-xs text-offWhite/40 leading-relaxed max-w-sm">
                Vast is in closed beta. Built in Toronto for people who want the world to eat better.
                <br />
                © 2026 Vast (No Low Studio). Zero trackers, zero cookies.
              </p>
            </div>
            
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-vastYellow">Connect</span>
              <a href="mailto:steven@nolow.life" className="text-sm text-offWhite/60 hover:text-vastYellow transition-premium">
                steven@nolow.life
              </a>
              <a href="https://www.linkedin.com/in/smuratcea/" target="_blank" rel="noopener noreferrer" className="text-sm text-offWhite/60 hover:text-vastYellow transition-premium">
                LinkedIn Profile
              </a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};
