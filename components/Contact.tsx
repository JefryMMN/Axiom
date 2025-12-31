import React from 'react';
import { useReveal } from '../hooks/useReveal';

const Contact: React.FC = () => {
  const { ref, isActive } = useReveal();

  return (
    <section id="contact" className="bg-dark-light px-6 md:px-16 py-32 text-center">
      <div 
        ref={ref}
        className={`transition-all duration-1000 ease-expo transform ${
          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <p className="text-[0.7rem] font-medium tracking-[0.25em] uppercase text-sage/50 mb-6 flex items-center justify-center gap-4 before:content-[''] before:w-[30px] before:h-[1px] before:bg-sage/30">
          Get in Touch
        </p>
        <h2 className="font-display text-[clamp(3rem,8vw,7rem)] font-bold leading-none tracking-[-0.03em] text-sage mb-12">
          <a href="mailto:hello@axiom.agency" className="hover:opacity-70 transition-opacity duration-300 hover-trigger">
            hello@axiom.agency
          </a>
        </h2>
        <p className="text-[1.1rem] font-light text-sage/60 max-w-[500px] mx-auto mb-16">
          Ready to transform your marketing? Let's create something extraordinary together.
        </p>
        
        <a href="mailto:hello@axiom.agency" className="btn-primary inline-flex items-center gap-4 px-10 py-5 bg-sage text-dark font-display text-sm font-semibold tracking-[0.05em] transition-all duration-500 ease-expo relative overflow-hidden group hover-trigger">
            <span className="absolute inset-0 bg-dark transform -translate-x-full transition-transform duration-500 ease-expo group-hover:translate-x-0" />
            <span className="relative z-[1] transition-colors duration-500 ease-expo group-hover:text-sage">Start a Project</span>
            <svg className="w-4 h-4 relative z-[1] transition-all duration-500 ease-expo stroke-current group-hover:text-sage group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
        </a>
      </div>
    </section>
  );
};

export default Contact;