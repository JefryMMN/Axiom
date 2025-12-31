import React, { useEffect, useState } from 'react';

interface LoaderProps {
  onComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [isHiding, setIsHiding] = useState(false);

  useEffect(() => {
    // Sequence matching CSS animations
    const timer = setTimeout(() => {
      setIsHiding(true);
      setTimeout(onComplete, 800); // Wait for transition out
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 bg-dark z-[10000] flex flex-col items-center justify-center gap-8 transition-opacity duration-[800ms] ease-expo ${
        isHiding ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="font-display text-[clamp(1.5rem,4vw,2.5rem)] font-bold text-sage overflow-hidden flex">
        {['A', 'X', 'I', 'O', 'M'].map((letter, i) => (
          <span
            key={i}
            className="inline-block transform translate-y-full animate-loader-slide"
            style={{ animationDelay: `${0.1 + i * 0.05}s` }}
          >
            {letter}
          </span>
        ))}
      </div>
      <div className="w-[200px] h-[1px] bg-sage/20 relative overflow-hidden">
        <div className="absolute left-0 top-0 h-full w-0 bg-sage animate-loader-progress" />
      </div>
    </div>
  );
};

export default Loader;