const ProjectCard = ({
  title,
  subtitle,
  accent,
}: {
  title: string
  subtitle: string
  accent: string
}) => {
  return (
    <div className="group cursor-pointer">
      <div className="w-full aspect-[4/3] bg-[#F5F5F7] mb-6 overflow-hidden relative rounded-2xl">
        <div
          className="absolute inset-0 opacity-90 group-hover:scale-105 transition-transform duration-700"
          style={{
            background: `radial-gradient(600px 300px at 30% 30%, ${accent}, rgba(255,255,255,0) 60%), linear-gradient(135deg, #f6f7fb 0%, #e9ebf2 45%, #ffffff 100%)`,
          }}
        />
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-medium tracking-tight mb-2">{title}</h3>
          <p className="text-sm text-[#86868b]">{subtitle}</p>
        </div>
      </div>
    </div>
  )
}

const MainContent = () => {
  return (
    <div
      className="w-full pb-12 font-sans text-[#1d1d1f]"
      style={{
        background:
          'linear-gradient(to bottom, white 0%, #EFEFF5 200px, #EFEFF5 100%)',
      }}
    >
      <section className="px-6 md:px-12 py-16 md:py-24 border-b border-black/[0.08]">
        <h3 className="text-xl md:text-[22px] font-medium tracking-tight mb-8">
          Our trusted partners, from bold startups to global icons
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            Facebook
          </div>
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            GitHub
          </div>
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            Google
          </div>
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            Amazon
          </div>
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            Netflix
          </div>
          <div className="flex items-center justify-center h-24 rounded-2xl bg-[#F5F5F7] text-[#1d1d1f] font-semibold text-lg hover:bg-[#EBEDF0] transition-colors cursor-pointer">
            Spotify
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 py-16 md:py-24 border-b border-black/[0.08]">
        <h2 className="text-[clamp(36px,4.6vw,60px)] leading-[1.08] tracking-tight mb-12 font-normal">
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <ProjectCard
            title="Recipe app"
            subtitle="Digital Product, UI/UX Design"
            accent="rgba(29, 78, 216, 0.18)"
          />
          <ProjectCard
            title="Nexora App"
            subtitle="AI powered solution"
            accent="rgba(236, 72, 153, 0.18)"
          />
        </div>
      </section>

      <section className="px-6 md:px-12 py-16 md:py-24 border-b border-black/[0.08]">
        <div className="w-full max-w-4xl">
          <h2 className="text-[clamp(36px,4.6vw,60px)] leading-[1.08] tracking-tight mb-8 font-normal">
            We merge aesthetics with engineering to build category-defining
            digital experiences.
          </h2>
          <p className="text-base md:text-lg text-[#86868b] leading-[1.6] max-w-2xl mb-8">
            Based at the intersection of culture and technology, MinimalPortfolio
            is an independent design practice. We partner with ambitious
            founders and forward-thinking brands to craft products that leave a
            lasting impact.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-base font-medium hover:opacity-70 transition-opacity"
          >
            Read our manifesto
          </a>
        </div>
      </section>

      <section className="px-6 md:px-12 py-16 md:py-24">
        <h2 className="text-[clamp(36px,4.6vw,60px)] leading-[1.08] tracking-tight mb-12 font-normal">
          Core Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div>
            <h3 className="text-xl font-medium tracking-tight mb-4">
              Brand Systems
            </h3>
            <p className="text-base text-[#86868b] leading-[1.6]">
              Visual identity, typography, tone of voice, and comprehensive
              design guidelines for modern companies.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-medium tracking-tight mb-4">
              Digital Products
            </h3>
            <p className="text-base text-[#86868b] leading-[1.6]">
              UX/UI design, interactive prototyping, and human-centered
              interfaces for web and mobile.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-medium tracking-tight mb-4">
              Web Engineering
            </h3>
            <p className="text-base text-[#86868b] leading-[1.6]">
              High-performance front-end architecture, creative coding, and
              robust CMS implementations.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-medium tracking-tight mb-4">
              Motion & 3D
            </h3>
            <p className="text-base text-[#86868b] leading-[1.6]">
              Immersive interactions, product visualizations, and fluid motion
              design that brings brands to life.
            </p>
          </div>
        </div>
      </section>

      <footer className="px-6 md:px-12 pt-12 border-t border-black/[0.08] mt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="text-xl font-medium tracking-tight">
            MinimalPortfolio
          </div>
          <div className="flex gap-8 text-sm font-medium text-[#86868b]">
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">
              LinkedIn
            </a>
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">
              Instagram
            </a>
          </div>
          <div className="text-sm text-[#86868b]">
            © {new Date().getFullYear()} All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default MainContent

