import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import profileImg from '../../assets/profile.jpg';
import { SocialIcon } from '../common/SocialIcons';

export const Home = (props) => {
  const nameParts = personalInfo.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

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
              {Object.entries(personalInfo.socialLinks).map(([platform, url]) => (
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
                  <SocialIcon platform={platform} size={18} className="group-hover:text-white transition-colors" />
                </a>
              ))}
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
