import React from 'react';

const Marquee: React.FC = () => {
  const items = [
    'Brand Strategy', 'Creative Direction', 'Digital Experience', 
    'Performance Marketing', 'Content Production', 'Social & Influence'
  ];

  const Content = () => (
    <div className="flex items-center gap-16 pr-16 shrink-0">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <span className="font-display text-base font-semibold tracking-[0.1em] uppercase whitespace-nowrap text-sage/50">
            {item}
          </span>
          <div className="w-1 h-1 bg-sage rounded-full opacity-50" />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="py-12 border-t border-b border-sage/10 overflow-hidden">
      <div className="flex animate-marquee hover:[animation-play-state:paused] w-max">
        <Content />
        <Content />
      </div>
    </div>
  );
};

export default Marquee;