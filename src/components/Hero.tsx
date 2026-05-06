
import bgImage from '../assets/image.png';

const Hero = () => {
  return (
    <div className="flex flex-col relative min-h-[100svh] overflow-hidden shrink-0">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none [mask-image:linear-gradient(to_top,transparent_0%,black_50%)]">
        <img src={bgImage} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 py-16 md:px-12 md:py-24">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-[clamp(36px,4.6vw,60px)] leading-[1.08] tracking-tight mb-8 font-normal">
            MinimalPortfolio is a global design & technology studio accelerating tomorrow's ideas.
          </h1>
          <p className="text-lg md:text-xl leading-[1.5] text-black mb-12 font-normal max-w-xl mx-auto">
            We create strategies, brand systems, digital products, and experiences for the world's most disruptive thinkers.
          </p>
          <button className="bg-[#1d1d1f] text-white text-base md:text-lg font-medium px-8 py-4 rounded-full hover:bg-black transition-colors flex items-center justify-center">
            Our Work
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
