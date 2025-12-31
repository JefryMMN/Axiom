import React, { useEffect, useRef, useState } from 'react';

const StatItem: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          const numericValue = parseInt(value);
          const suffix = value.replace(/[0-9]/g, '');
          
          if (!isNaN(numericValue)) {
            let start = 0;
            const duration = 1500; // 1.5s
            const increment = numericValue / (duration / 25); // 25ms per frame

            const timer = setInterval(() => {
              start += increment;
              if (start >= numericValue) {
                setDisplayValue(value);
                clearInterval(timer);
                setHasAnimated(true);
              } else {
                setDisplayValue(Math.floor(start) + suffix);
              }
            }, 25);
          }
          observer.unobserve(element);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="p-8 text-center hover-trigger">
      <div className="font-display text-[clamp(3rem,6vw,5rem)] font-bold text-sage leading-none mb-2">
        {displayValue}
      </div>
      <p className="text-xs font-medium tracking-[0.15em] uppercase text-sage/50">
        {label}
      </p>
    </div>
  );
};

const Stats: React.FC = () => {
  const stats = [
    { value: '150+', label: 'Global Brands' },
    { value: '47', label: 'Industry Awards' },
    { value: '12', label: 'Countries' },
    { value: '98%', label: 'Client Retention' },
  ];

  return (
    <section className="bg-dark px-6 md:px-16 py-24">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
};

export default Stats;