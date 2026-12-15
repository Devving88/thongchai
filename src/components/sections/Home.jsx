import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import profileImg from '../../assets/profile.jpg';

const GithubIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const DribbbleIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
    <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
    <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
  </svg>
);

const FacebookIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const MailIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const Home = (props) => {
  const nameParts = personalInfo.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  const socialIcons = {
    github: GithubIcon,
    facebook: FacebookIcon,
    email: MailIcon,
    linkedin: LinkedinIcon,
    twitter: TwitterIcon,
    dribbble: DribbbleIcon,
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 lg:px-20 py-12 lg:py-0 animate-fadeIn relative overflow-hidden">
      {/* Background Decorative Gradient Orbs */}
      <div 
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ backgroundColor: 'var(--accent-color)' }}
      />
      <div 
        className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ backgroundColor: 'var(--accent-color)' }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-7xl mx-auto w-full relative z-10">
        {/* Left Column: Avatar presentation */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative group">
            {/* Decorative accent glow background */}
            <div 
              className="absolute -inset-1 rounded-3xl opacity-30 group-hover:opacity-60 transition duration-500 blur-xl"
              style={{ backgroundColor: 'var(--accent-color)' }}
            />

            {/* Avatar container */}
            <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden border-4 border-dark-700 shadow-2xl relative bg-dark-800">
              <img
                src={profileImg}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-4 -right-4 sm:bottom-4 sm:-right-6 bg-dark-800/95 border border-white/10 px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl shadow-2xl backdrop-blur-md flex items-center gap-3 animate-bounce duration-1000">
              <span className="text-2xl">🔥</span>
              <div>
                <div className="text-sm font-extrabold text-white">10+ Projects</div>
                <div className="text-xs text-white/60 uppercase tracking-wider font-medium">หาสถานที่ฝึกงาน</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Bio & CTA */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
          {/* Subtitle Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-dark-800/80 border border-white/10 shadow-md">
            <span 
              className="w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--accent-color)' }}
            />
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-white/90">
              HELLO THERE !
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-tight tracking-tight">
            I'M {firstName}{' '}
            <span style={{ color: 'var(--accent-color)' }}>{lastName}</span>
          </h1>

          {/* Role Titles */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-semibold tracking-wider text-white/80 uppercase">
            {personalInfo.titles.map((title, index) => (
              <React.Fragment key={title}>
                {index > 0 && <span style={{ color: 'var(--accent-color)' }}>•</span>}
                <span className="hover:text-white transition-colors">{title}</span>
              </React.Fragment>
            ))}
          </div>

          {/* Bio Paragraph */}
          <p className="text-white/70 leading-relaxed max-w-xl text-base sm:text-lg">
            {personalInfo.bio}
          </p>

          {/* CTA Buttons & Social Links */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
            {/* Tunis-style More About Me button */}
            <button
              onClick={() => (props.onNavigate ? props.onNavigate('about') : document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }))}
              className="group relative inline-flex items-center justify-between pl-8 pr-16 py-4 rounded-full border-2 overflow-hidden font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg cursor-pointer w-full sm:w-auto"
              style={{
                borderColor: 'var(--accent-color)',
                color: '#ffffff',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--accent-color)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span className="relative z-10">MORE ABOUT ME</span>
              <span 
                className="absolute right-0 top-0 bottom-0 w-14 flex items-center justify-center text-white rounded-r-full transition-all duration-300 group-hover:w-full group-hover:bg-transparent"
                style={{ backgroundColor: 'var(--accent-color)' }}
              >
                <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            {/* Social Links Row */}
            <div className="flex items-center gap-3">
              {Object.entries(personalInfo.socialLinks).map(([platform, url]) => {
                const IconComponent = socialIcons[platform] || GithubIcon;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={platform}
                    className="w-12 h-12 rounded-full bg-dark-800 border border-white/10 flex items-center justify-center text-white/80 transition-all duration-300 shadow-md group hover:scale-110"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                      e.currentTarget.style.borderColor = 'var(--accent-color)';
                      e.currentTarget.classList.add('text-white');
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#1b1b1b';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.classList.remove('text-white');
                    }}
                  >
                    <IconComponent size={18} className="group-hover:text-white transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator (Tunis-style) */}
      <div 
        onClick={() => (props.onNavigate ? props.onNavigate('about') : document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }))}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 cursor-pointer z-20 group"
      >
        <div className="flex items-center gap-1 text-[11px] font-semibold tracking-widest text-white/60 group-hover:text-white transition-colors uppercase">
          <span>Scroll</span>
          <ChevronDown size={14} className="animate-bounce" style={{ color: 'var(--accent-color)' }} />
        </div>
        <div className="w-5 h-9 border-2 border-white/20 group-hover:border-[var(--accent-color)] rounded-full flex justify-center p-1 transition-colors">
          <div className="w-1 h-2.5 rounded-full animate-bounce" style={{ backgroundColor: 'var(--accent-color)' }} />
        </div>
      </div>
    </section>
  );
};
