import React, { useState, useEffect, useRef } from 'react';

export const ScrollReveal = ({ children, className = '', delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.15,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const delayStyle = delay ? { transitionDelay: typeof delay === 'number' ? `${delay}ms` : delay } : {};

  return (
    <div
      ref={ref}
      style={delayStyle}
      className={`transition-all duration-700 ease-out ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-12 scale-95 pointer-events-none'
      } ${className}`}
    >
      {children}
    </div>
  );
};
