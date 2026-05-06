
import project1 from '../assets/1.png';
import project2 from '../assets/2.png';

const MainContent = () => {
  return (
    <div 
      className="w-full pb-12 font-sans text-[#1d1d1f]"
      style={{ background: 'linear-gradient(to bottom, white 0%, #EFEFF5 200px, #EFEFF5 100%)' }}
    >
      
      {/* Partners Section */}
      <section className="px-6 md:px-12 py-16 md:py-24 border-b border-black/[0.08]">
        <h3 className="text-xl md:text-[22px] font-medium tracking-tight mb-8">
          Our trusted partners, from bold startups to global icons
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                   {/* Facebook */}
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg gap-2 hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-[#0866FF]">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Facebook
          </div>
          
          {/* GitHub */}
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg gap-2 hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-black">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            GitHub
          </div>
          
          {/* Google */}
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg gap-2 hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Google
          </div>

          {/* Amazon */}
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg gap-2 hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.912 11.64c0 1.2-.696 2.16-2.136 2.16-1.14 0-1.74-.84-1.74-1.68 0-1.236.78-2.124 2.244-2.124h1.632v1.644zm.144-4.8c-1.32-.24-2.82-.3-4.14-.3-2.1 0-4.188.372-5.748 1.776-.732.66-1.152 1.548-1.152 2.508 0 1.836 1.488 3.036 3.6 3.036 1.26 0 2.232-.276 3.12-.852.12.3.264.552.456.78.36.42 1.224 1.152 2.688 1.152.936 0 1.716-.168 2.4-.552.312-.18.492-.504.492-.816l.012-3.144c0-2.316-.06-4.428-2.724-5.46-1.152-.444-2.82-.576-3.996-.576-1.92 0-3.84.444-5.328 1.428-.324.216-.36.636-.084.888l1.32 1.2c.204.18.528.168.744-.024.78-.732 1.944-1.104 3.18-1.104 1.584 0 2.148.744 2.148 1.728v.348h-1.656c-2.472 0-4.596 1.248-4.596 3.696 0 1.92 1.356 3.348 3.552 3.348 1.596 0 2.58-.6 3.144-1.284.144.156.324.288.54.396.48.24.972.36 1.452.36 1.452 0 2.088-.876 2.088-2.148V7.128c0-3.216-1.74-4.224-4.548-4.224-2.172 0-4.32.552-6 1.812-.24.18-.276.54-.048.756l1.248 1.128c.204.192.516.18.732-.024.816-.768 1.98-1.14 3.324-1.14 2.016 0 2.724.852 2.724 2.1v.24h-2.1z" />
              <path d="M3.732 20.376c3.48 2.532 8.4 3.732 12.696 3.732 2.892 0 5.76-.552 8.244-1.776.324-.156.408-.576.132-.816-.276-.252-.66-.192-.936-.06-2.22 1.104-4.788 1.62-7.368 1.62-4.044 0-8.244-1.188-11.376-3.48-.348-.252-.78.108-.392.78z" />
              <path d="M23.016 21.6c-.348-.444-2.28-1.044-3.144-1.176-.324-.048-.48.24-.264.48 1.152 1.284 3.036 1.152 3.336 1.056.3-.096.348-1.752.072-2.316-.108-.228-.396-.132-.384.156.024.588.384 1.8.384 1.8z" />
            </svg>
            Amazon
          </div>

          {/* Netflix */}
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg gap-2 hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            <svg width="20" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-[#E50914]">
              <path d="M6.07 0L4 0.01V24H6.07V13.11L17.93 24H20V0.01H17.93V10.89L6.07 0Z" />
            </svg>
            Netflix
          </div>

          {/* Spotify */}
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg gap-2 hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-[#1DB954]">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.502 17.31c-.216.353-.674.464-1.027.247-2.853-1.743-6.444-2.137-10.673-1.173-.404.092-.813-.162-.905-.566-.092-.404.162-.813.566-.905 4.636-1.059 8.608-.604 11.792 1.342.353.217.464.675.247 1.055zm1.467-3.26c-.272.443-.848.587-1.29.314-3.266-2.008-8.243-2.593-12.103-1.42-.5.152-1.026-.134-1.178-.633-.153-.5.134-1.027.633-1.178 4.414-1.34 9.9-1.34 13.626.945.443.272.587.848.314 1.29l-.002.002zm.126-3.393c-3.917-2.326-10.372-2.54-14.133-1.398-.6.182-1.23-.162-1.413-.763-.182-.6.162-1.23.763-1.413 4.312-1.31 11.442-1.06 15.95 1.615.54.32.715 1.022.395 1.562-.32.54-1.022.715-1.562.395l-.002.002z"/>
            </svg>
            Spotify
          </div>

        </div>
      </section>

      {/* Selected Work */}
      <section className="px-6 md:px-12 py-16 md:py-24 border-b border-black/[0.08]">
        <h2 className="text-[clamp(36px,4.6vw,60px)] leading-[1.08] tracking-tight mb-12 font-normal">
          Featured Projects
        </h2>
        
        {/* Work Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Project 1 */}
          <div className="group cursor-pointer">
            <div className="w-full aspect-[4/3] bg-[#F5F5F7] mb-6 overflow-hidden relative">
              <img src={project1} alt="Recipe app" className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-medium tracking-tight mb-2">Recipe app</h3>
                <p className="text-sm text-[#86868b]">Digital Product, UI/UX Design</p>
              </div>
            </div>
          </div>
          
          {/* Project 2 */}
          <div className="group cursor-pointer">
            <div className="w-full aspect-[4/3] bg-[#F5F5F7] mb-6 overflow-hidden relative">
              <img src={project2} alt="Nexora App Ai powered solution" className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-medium tracking-tight mb-2">Nexora App</h3>
                <p className="text-sm text-[#86868b]">AI powered solution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 md:px-12 py-16 md:py-24 border-b border-black/[0.08]">
        <div className="w-full max-w-4xl">
          <h2 className="text-[clamp(36px,4.6vw,60px)] leading-[1.08] tracking-tight mb-8 font-normal">
            We merge aesthetics with engineering to build category-defining digital experiences.
          </h2>
          <p className="text-base md:text-lg text-[#86868b] leading-[1.6] max-w-2xl mb-8">
            Based at the intersection of culture and technology, MinimalPortfolio is an independent design practice. We partner with ambitious founders and forward-thinking brands to craft products that leave a lasting impact.
          </p>
          <a href="#" className="inline-flex items-center gap-2 text-base font-medium hover:opacity-70 transition-opacity">
            Read our manifesto 
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-6 md:px-12 py-16 md:py-24">
        <h2 className="text-[clamp(36px,4.6vw,60px)] leading-[1.08] tracking-tight mb-12 font-normal">
          Core Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div>
            <h3 className="text-xl font-medium tracking-tight mb-4">Brand Systems</h3>
            <p className="text-base text-[#86868b] leading-[1.6]">
              Visual identity, typography, tone of voice, and comprehensive design guidelines for modern companies.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-medium tracking-tight mb-4">Digital Products</h3>
            <p className="text-base text-[#86868b] leading-[1.6]">
              UX/UI design, interactive prototyping, and human-centered interfaces for web and mobile.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-medium tracking-tight mb-4">Web Engineering</h3>
            <p className="text-base text-[#86868b] leading-[1.6]">
              High-performance front-end architecture, creative coding, and robust CMS implementations.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-medium tracking-tight mb-4">Motion & 3D</h3>
            <p className="text-base text-[#86868b] leading-[1.6]">
              Immersive interactions, product visualizations, and fluid motion design that brings brands to life.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 pt-12 border-t border-black/[0.08] mt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="text-xl font-medium tracking-tight">
            MinimalPortfolio
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-[#86868b]">
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">Twitter</a>
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">Instagram</a>
          </div>
          <div className="text-sm text-[#86868b]">
            © {new Date().getFullYear()} All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainContent;
