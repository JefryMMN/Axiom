import React from 'react';
import { useReveal } from '../hooks/useReveal';

const WorkItem: React.FC<{
  number: string;
  title: string;
  tags: string[];
  client: string;
  image: string;
  index: number;
}> = ({ number, title, tags, client, image, index }) => {
  const { ref, isActive } = useReveal();

  return (
    <a
      href="#"
      ref={ref}
      className={`group grid grid-cols-1 lg:grid-cols-2 min-h-[auto] lg:min-h-[70vh] border-b border-sage/10 first:border-t relative overflow-hidden text-sage hover:text-white transition-all duration-1000 ease-expo transform ${
        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ direction: index % 2 === 1 ? 'rtl' : 'ltr' }}
    >
      <div 
        className="p-8 lg:p-16 flex flex-col justify-center"
        style={{ direction: 'ltr' }}
      >
        <span className="font-display text-xs font-semibold tracking-[0.2em] text-sage/40 mb-8 block">
          {number}
        </span>
        <h3 className="font-display text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-[1.2] mb-6 transition-colors duration-400 group-hover:text-white">
          {title}
        </h3>
        <div className="flex gap-4 flex-wrap mb-8">
          {tags.map((tag) => (
            <span key={tag} className="text-[0.7rem] font-medium tracking-[0.1em] uppercase text-sage/50 px-4 py-2 border border-sage/20">
              {tag}
            </span>
          ))}
        </div>
        <p className="text-sm text-sage/60">{client}</p>
      </div>

      <div 
        className="relative aspect-video lg:aspect-auto overflow-hidden group hover-trigger"
        style={{ direction: 'ltr' }}
      >
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-1000 ease-expo group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-dark/30 transition-opacity duration-500 group-hover:opacity-0" />
      </div>
    </a>
  );
};

const Work: React.FC = () => {
  const { ref: headerRef, isActive: isHeaderActive } = useReveal();

  const projects = [
    {
      number: '01',
      title: 'Redefining luxury in the digital age',
      tags: ['Brand Strategy', 'Digital'],
      client: 'Emirates Airlines',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&h=700&fit=crop',
    },
    {
      number: '02',
      title: 'AI-powered customer journeys',
      tags: ['Digital Experience', 'Technology'],
      client: 'NVIDIA',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=900&h=700&fit=crop',
    },
    {
      number: '03',
      title: 'From followers to community',
      tags: ['Social Media', 'Content'],
      client: 'Spotify MENA',
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=900&h=700&fit=crop',
    },
  ];

  return (
    <section id="work" className="bg-dark-light px-0 py-32">
       <div 
        ref={headerRef}
        className={`px-6 md:px-16 mb-20 transition-all duration-1000 ease-expo transform ${
          isHeaderActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
       >
        <p className="text-[0.7rem] font-medium tracking-[0.25em] uppercase text-sage/50 mb-6 flex items-center gap-4 before:content-[''] before:w-[30px] before:h-[1px] before:bg-sage/30">
          Selected Work
        </p>
        <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.02em] text-sage">
          Projects that define brands
        </h2>
      </div>

      <div className="grid gap-0">
        {projects.map((project, index) => (
          <WorkItem key={index} {...project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Work;