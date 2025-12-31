import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-16 pt-32 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_20%_50%,#C2CABB_0%,transparent_50%),radial-gradient(circle_at_80%_50%,#C2CABB_0%,transparent_50%)] pointer-events-none"></div>
      
      <div className="relative z-[1] max-w-[1400px]">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-sage/60 mb-8 flex items-center gap-4 before:content-[''] before:w-10 before:h-[1px] before:bg-sage/40">
          Creative Marketing Agency
        </p>
        
        <h1 className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.95] tracking-[-0.03em] text-sage mb-12">
          <span className="block overflow-hidden">
            <span className="inline-block translate-y-full animate-slide-up">We craft</span>
          </span>
          <span className="block overflow-hidden">
            <span className="inline-block translate-y-full animate-slide-up text-outline delay-100">extraordinary</span>
          </span>
          <span className="block overflow-hidden">
            <span className="inline-block translate-y-full animate-slide-up delay-200">brand stories</span>
          </span>
        </h1>

        <p className="text-[1.1rem] font-light leading-[1.8] text-sage/70 max-w-[500px] mb-16">
          Strategic creativity that transforms brands and moves people. 
          We blend insight with imagination to create marketing that matters.
        </p>

        <div className="flex flex-wrap gap-8 items-center">
          <a href="#work" className="btn-primary inline-flex items-center gap-4 px-10 py-5 bg-sage text-dark font-display text-sm font-semibold tracking-[0.05em] transition-all duration-500 ease-expo relative overflow-hidden group hover-trigger">
            <span className="absolute inset-0 bg-dark transform -translate-x-full transition-transform duration-500 ease-expo group-hover:translate-x-0" />
            <span className="relative z-[1] transition-colors duration-500 ease-expo group-hover:text-sage">View Our Work</span>
            <svg className="w-4 h-4 relative z-[1] transition-all duration-500 ease-expo stroke-current group-hover:text-sage group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          
          <a href="#contact" className="text-sage text-[0.85rem] font-normal relative pb-1 border-b border-sage/30 hover:border-sage transition-colors duration-300 hover-trigger">
            Let's Talk
          </a>
        </div>
      </div>

      <div className="hidden md:flex absolute bottom-16 right-16 flex-col items-center gap-4">
        <span className="text-[0.7rem] tracking-[0.2em] uppercase text-sage/50 [writing-mode:vertical-rl]">Scroll</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-sage to-transparent animate-scroll-line" />
      </div>
    </section>
  );
};

export default Hero;