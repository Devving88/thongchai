import React from 'react';

export const SectionTitle = ({ title, highlight, bgText }) => {
  const backgroundText = bgText || highlight || title;

  return (
    <div className="relative text-center pb-12 pt-4">
      <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl sm:text-6xl md:text-8xl font-black text-white/5 uppercase select-none tracking-widest w-full pointer-events-none">
        {backgroundText}
      </h2>
      <h3 className="relative z-10 text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase text-white tracking-wide">
        {title}{' '}
        {highlight && (
          <span style={{ color: 'var(--accent-color)' }}>
            {highlight}
          </span>
        )}
      </h3>
    </div>
  );
};
