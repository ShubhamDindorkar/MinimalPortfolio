import Hero from './Hero'
import MainContent from './MainContent'

export default function MinimalPortfolioPage() {
  return (
    <div className="bg-gray-100 min-h-screen flex justify-center font-sans text-[#1d1d1f]">
      <div className="w-full max-w-7xl bg-white flex relative shadow-2xl">
        <div
          className="w-12 shrink-0 border-r border-black/[0.08]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(315deg, rgba(26,26,26,0.25), rgba(26,26,26,0.25) 1px, transparent 1px, transparent 8px)',
          }}
        />

        <div className="flex-1 flex flex-col min-w-0 relative">
          <div className="sticky top-0 z-50 w-full h-0">
            <nav className="absolute top-0 left-0 w-full bg-white/60 backdrop-blur-md flex items-center justify-between px-6 py-2 md:px-12 md:py-3 border-b border-black/[0.08]">
              <div className="text-xl font-medium tracking-tight">
                MinimalPortfolio
              </div>
              <div className="hidden md:flex items-center gap-8">
                <a
                  href="#"
                  className="text-base font-medium hover:opacity-70 transition-opacity"
                >
                  Work
                </a>
                <a
                  href="#"
                  className="text-base font-medium hover:opacity-70 transition-opacity"
                >
                  Studio
                </a>
                <a
                  href="#"
                  className="text-base font-medium hover:opacity-70 transition-opacity"
                >
                  Journal
                </a>
                <a
                  href="#"
                  className="text-base font-medium bg-[#1d1d1f] text-white px-5 py-2 rounded-full hover:opacity-80 transition-opacity flex items-center justify-center"
                >
                  Contact
                </a>
              </div>
            </nav>
          </div>

          <Hero />
          <MainContent />
        </div>

        <div
          className="w-12 shrink-0 border-l border-black/[0.08]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(315deg, rgba(26,26,26,0.25), rgba(26,26,26,0.25) 1px, transparent 1px, transparent 8px)',
          }}
        />
      </div>
    </div>
  )
}

