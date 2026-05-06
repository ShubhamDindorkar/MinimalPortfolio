import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import MainContent from './components/MainContent';
import Lenis from 'lenis';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center font-sans text-[#1d1d1f] overflow-x-hidden">
      {/* Main Grid Wrapper */}
      <div className="w-full max-w-7xl bg-white flex relative shadow-2xl">
        
        {/* Left Scale */}
        <div 
          className="hidden md:block w-12 shrink-0 border-r border-black/[0.08]" 
          style={{
            backgroundImage: 'repeating-linear-gradient(315deg, rgba(26,26,26,0.25), rgba(26,26,26,0.25) 1px, transparent 1px, transparent 8px)'
          }}
        ></div>

        {/* Center Scrollable Content */}
        <div className="flex-1 flex flex-col min-w-0 relative">
          
          {/* Sticky Navbar */}
          <div className="sticky top-0 z-50 w-full h-0">
            <nav className="absolute top-0 left-0 w-full bg-white/60 backdrop-blur-md flex items-center justify-between px-6 py-2 md:px-12 md:py-3 border-b border-black/[0.08]">
              <div className="text-xl font-medium tracking-tight">
                MinimalPortfolio
              </div>
              <div className="hidden md:flex items-center gap-8">
                <a href="#" className="text-base font-medium hover:opacity-70 transition-opacity">Work</a>
                <a href="#" className="text-base font-medium hover:opacity-70 transition-opacity">Studio</a>
                <a href="#" className="text-base font-medium hover:opacity-70 transition-opacity">Journal</a>
                <a href="#" className="text-base font-medium bg-[#1d1d1f] text-white px-5 py-2 rounded-full hover:opacity-80 transition-opacity flex items-center justify-center">
                  Contact
                </a>
              </div>

              <button
                type="button"
                className="md:hidden inline-flex items-center justify-center rounded-full border border-black/[0.12] bg-white/70 px-4 py-2 text-sm font-medium hover:bg-white transition-colors"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                {mobileMenuOpen ? 'Close' : 'Menu'}
              </button>
            </nav>

            {mobileMenuOpen && (
              <div className="absolute top-[44px] left-0 w-full md:hidden px-6">
                <div className="rounded-2xl border border-black/[0.08] bg-white/90 backdrop-blur-md shadow-lg overflow-hidden">
                  <div className="flex flex-col py-2">
                    <a
                      href="#"
                      className="px-4 py-3 text-base font-medium hover:bg-black/[0.04] transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Work
                    </a>
                    <a
                      href="#"
                      className="px-4 py-3 text-base font-medium hover:bg-black/[0.04] transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Studio
                    </a>
                    <a
                      href="#"
                      className="px-4 py-3 text-base font-medium hover:bg-black/[0.04] transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Journal
                    </a>
                    <div className="px-4 py-3">
                      <a
                        href="#"
                        className="w-full text-base font-medium bg-[#1d1d1f] text-white px-5 py-3 rounded-full hover:opacity-80 transition-opacity flex items-center justify-center"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Contact
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Hero />
          <MainContent />
        </div>

        {/* Right Scale */}
        <div 
          className="hidden md:block w-12 shrink-0 border-l border-black/[0.08]" 
          style={{
            backgroundImage: 'repeating-linear-gradient(315deg, rgba(26,26,26,0.25), rgba(26,26,26,0.25) 1px, transparent 1px, transparent 8px)'
          }}
        ></div>

      </div>
    </div>
  );
}

export default App;
