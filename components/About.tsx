import React from 'react';
import { useReveal } from '../hooks/useReveal';

const About: React.FC = () => {
  const { ref: contentRef, isActive: isContentActive } = useReveal();
  const { ref: imageRef, isActive: isImageActive } = useReveal();

  return (
    <section id="about" className="bg-dark px-6 md:px-16 py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div 
          ref={contentRef} 
          className={`transition-all duration-1000 ease-expo transform ${isContentActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="mb-20">
            <p className="text-[0.7rem] font-medium tracking-[0.25em] uppercase text-sage/50 mb-6 flex items-center gap-4 before:content-[''] before:w-[30px] before:h-[1px] before:bg-sage/30">
              About Us
            </p>
            <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.02em] text-sage">
              We don't just make campaigns. We build movements.
            </h2>
          </div>
          <p className="text-[1.1rem] font-light leading-[2] text-sage/70 mb-8">
            AXIOM is a creative marketing agency based in Dubai, built for brands that refuse to blend in. We combine strategic rigor with creative audacity to deliver work that transforms businesses.
          </p>
          <p className="text-[1.1rem] font-light leading-[2] text-sage/70 mb-8">
            Our team of strategists, creatives, and technologists work as one to solve your most complex marketing challenges. Every project starts with deep understanding and ends with breakthrough results.
          </p>
          <a href="#work" className="btn-primary inline-flex items-center gap-4 px-10 py-5 bg-sage text-dark font-display text-sm font-semibold tracking-[0.05em] transition-all duration-500 ease-expo relative overflow-hidden group hover-trigger">
            <span className="absolute inset-0 bg-dark transform -translate-x-full transition-transform duration-500 ease-expo group-hover:translate-x-0" />
            <span className="relative z-[1] transition-colors duration-500 ease-expo group-hover:text-sage">Our Process</span>
            <svg className="w-4 h-4 relative z-[1] transition-all duration-500 ease-expo stroke-current group-hover:text-sage group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

        <div 
          ref={imageRef}
          className={`relative aspect-square lg:aspect-[4/5] overflow-hidden order-first lg:order-last transition-all duration-1000 ease-expo transform ${isImageActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=1000&fit=crop" 
            alt="AXIOM Office" 
            className="w-full h-full object-cover grayscale contrast-[1.1] transition-all duration-600 ease-expo hover:grayscale-0 hover:contrast-100"
          />
          <div className="absolute inset-0 border border-sage/20 pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default About;