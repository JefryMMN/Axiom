import React, { useEffect, useRef, useState } from 'react';

const Cursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Use refs for mutable values that update frequently to avoid re-renders
  const mouse = useRef({ x: 0, y: 0 });
  const cursor = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
      
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    // Global delegation for hover effects
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('hover-trigger') ||
        target.closest('.hover-trigger')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver);

    // Animation loop
    let animationFrameId: number;
    const animate = () => {
      // Lerp logic
      cursor.current.x += (mouse.current.x - cursor.current.x) * 0.1;
      cursor.current.y += (mouse.current.y - cursor.current.y) * 0.1;

      if (cursorRef.current) {
        cursorRef.current.style.left = `${cursor.current.x}px`;
        cursorRef.current.style.top = `${cursor.current.y}px`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  // Hide on mobile
  if (typeof window !== 'undefined' && window.innerWidth <= 768) return null;

  return (
    <>
      <div
        ref={cursorRef}
        className={`fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 border-[1.5px] border-sage rounded-full transition-all duration-300 ease-out 
          ${isHovering ? 'w-[60px] h-[60px] bg-sage/10 border-sage' : 'w-[20px] h-[20px]'}
          ${isClicking ? 'scale-75' : 'scale-100'}
          ${!isVisible ? 'opacity-0' : 'opacity-100'}
        `}
      />
      <div
        ref={dotRef}
        className={`fixed pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 w-[5px] h-[5px] bg-sage rounded-full
          ${!isVisible ? 'opacity-0' : 'opacity-100'}
        `}
      />
    </>
  );
};

export default Cursor;