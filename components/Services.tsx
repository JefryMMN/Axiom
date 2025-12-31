import React from 'react';
import { useReveal } from '../hooks/useReveal';

const ServiceCard: React.FC<{
  number: string;
  title: string;
  description: string;
}> = ({ number, title, description }) => {
  const { ref, isActive } = useReveal();

  return (
    <div
      ref={ref}
      className={`p-8 lg:p-12 border border-dark/15 relative overflow-hidden group hover-trigger transition-all duration-1000 ease-expo transform ${
        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="absolute inset-0 bg-dark transform translate-y-full transition-transform duration-500 ease-expo group-hover:translate-y-0" />
      
      <div className="relative z-10">
        <div className="font-display text-5xl font-extrabold text-dark/10 mb-8 transition-colors duration-500 ease-expo group-hover:text-sage/20">
          {number}
        </div>
        <h3 className="font-display text-xl font-bold mb-4 transition-colors duration-500 ease-expo group-hover:text-sage">
          {title}
        </h3>
        <p className="text-[0.9rem] leading-[1.7] text-dark/70 transition-colors duration-500 ease-expo group-hover:text-sage/70">
          {description}
        </p>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const { ref: headerRef, isActive: isHeaderActive } = useReveal();

  const services = [
    { number: '01', title: 'Brand Strategy', description: 'We define your purpose, position, and personality to create lasting connections with your audience.' },
    { number: '02', title: 'Creative Campaigns', description: 'Ideas that break through the noise and inspire action. Integrated campaigns that captivate.' },
    { number: '03', title: 'Digital Experience', description: 'Immersive digital touchpoints that deliver exceptional user experiences across all platforms.' },
    { number: '04', title: 'Performance Marketing', description: 'Data-driven campaigns that deliver measurable ROI and accelerate business growth.' },
    { number: '05', title: 'Content Production', description: 'Premium content that tells your story with impact. Video, photography, motion, and more.' },
    { number: '06', title: 'Social & Influence', description: 'Community-first strategies that amplify your reach through authentic connections.' },
  ];

  return (
    <section id="services" className="bg-sage text-dark px-6 md:px-16 py-32">
      <div 
        ref={headerRef}
        className={`mb-20 transition-all duration-1000 ease-expo transform ${
          isHeaderActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <p className="text-[0.7rem] font-medium tracking-[0.25em] uppercase text-dark/50 mb-6 flex items-center gap-4 before:content-[''] before:w-[30px] before:h-[1px] before:bg-dark/30">
          What We Do
        </p>
        <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.02em] text-dark">
          Services built for growth
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <ServiceCard key={service.number} {...service} />
        ))}
      </div>
    </section>
  );
};

export default Services;