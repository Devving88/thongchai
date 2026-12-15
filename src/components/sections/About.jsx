import React from 'react';
import { Download, Briefcase, GraduationCap } from 'lucide-react';
import { SectionTitle } from '../common/SectionTitle';
import { ScrollReveal } from '../common/ScrollReveal';
import { personalInfo, stats, skills, resume } from '../../data/portfolioData';

export const About = () => {
  return (
    <section className="min-h-screen py-20 px-6 lg:px-20 max-w-7xl mx-auto relative">
      {/* 1. Section Title */}
      <ScrollReveal>
        <SectionTitle title="ABOUT" highlight="ME" bgText="RESUME" />
      </ScrollReveal>

      {/* 2. Personal Infos & Stats Boxes */}
      <ScrollReveal delay={150}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          {/* Left: Personal Infos */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-bold uppercase mb-6 text-white tracking-wide">
              PERSONAL INFOS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {Object.entries(personalInfo.details).map(([key, value]) => (
                <div key={key} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                  <span className="text-white/60 font-medium">{key}:</span>
                  {key === 'Freelance' ? (
                    <span className="inline-flex items-center gap-2 font-bold text-white">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      {value}
                    </span>
                  ) : (
                    <span className="font-bold text-white">{value}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Download CV / View Certificate Button */}
            <a
              href={personalInfo.cvUrl || personalInfo.certificateUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--accent-color)] text-white font-bold px-7 py-3 mt-8 inline-flex items-center gap-4 group hover:bg-[var(--accent-color)] transition-all duration-300 shadow-lg cursor-pointer"
            >
              <span>VIEW CERTIFICATE (NCSA)</span>
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform group-hover:scale-105"
                style={{ backgroundColor: 'var(--accent-color)' }}
              >
                <Download size={18} />
              </div>
            </a>
          </div>

          {/* Right: Stats Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-dark-800 border border-white/5 rounded-2xl p-6 sm:p-8 hover:border-[var(--accent-color)] transition duration-300 shadow-xl"
                >
                  <div 
                    className="text-4xl sm:text-5xl font-extrabold"
                    style={{ color: 'var(--accent-color)' }}
                  >
                    {stat.value}
                  </div>
                  <div className="uppercase text-xs sm:text-sm font-semibold tracking-wider text-white/80 mt-2">
                    — {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* 3. Skills Section */}
      <ScrollReveal delay={300}>
        <div className="mb-20">
          <h3 className="text-2xl font-bold uppercase text-center mb-10 text-white tracking-wide">
            MY SKILLS
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-dark-800 border border-white/5 rounded-2xl p-6 hover:border-[var(--accent-color)] transition duration-300 flex flex-col items-center text-center group shadow-lg"
              >
                <div className="relative w-20 h-20 flex items-center justify-center mb-4">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      stroke="currentColor"
                      strokeWidth="6"
                      className="text-dark-700 fill-none"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeDasharray={201.06}
                      strokeDashoffset={201.06 - (201.06 * skill.percentage) / 100}
                      strokeLinecap="round"
                      className="fill-none transition-all duration-1000 ease-out"
                      style={{ color: 'var(--accent-color)' }}
                    />
                  </svg>
                  <span className="absolute text-sm font-bold text-white">{skill.percentage}%</span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold uppercase text-white/90 tracking-wider">
                  {skill.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 4. Resume Timeline Section */}
      <ScrollReveal delay={450}>
        <div className="mb-16">
          <h3 className="text-2xl font-bold uppercase text-center mb-12 text-white tracking-wide">
            EXPERIENCE & EDUCATION
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Column 1: Experience */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-dark-800 border border-white/10"
                  style={{ color: 'var(--accent-color)' }}
                >
                  <Briefcase size={20} />
                </div>
                <h4 className="text-xl font-bold uppercase tracking-wide text-white">Experience</h4>
              </div>

              <div className="border-l-2 border-dark-600 pl-8 relative space-y-10 ml-4">
                {resume.experience.map((item, index) => (
                  <div key={index} className="relative group">
                    <div 
                      className="absolute -left-[41px] top-0 w-6 h-6 rounded-full flex items-center justify-center bg-dark-800 border-2"
                      style={{ borderColor: 'var(--accent-color)', color: 'var(--accent-color)' }}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-color)' }} />
                    </div>
                    <span className="px-3 py-1 bg-dark-700 text-xs font-semibold rounded-full text-white/80 inline-block mb-2">
                      {item.year}
                    </span>
                    <h5 className="text-lg font-bold uppercase text-white">{item.title}</h5>
                    <div className="text-sm font-medium mb-2" style={{ color: 'var(--accent-color)' }}>
                      {item.place}
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-dark-800 border border-white/10"
                  style={{ color: 'var(--accent-color)' }}
                >
                  <GraduationCap size={20} />
                </div>
                <h4 className="text-xl font-bold uppercase tracking-wide text-white">Education</h4>
              </div>

              <div className="border-l-2 border-dark-600 pl-8 relative space-y-10 ml-4">
                {resume.education.map((item, index) => (
                  <div key={index} className="relative group">
                    <div 
                      className="absolute -left-[41px] top-0 w-6 h-6 rounded-full flex items-center justify-center bg-dark-800 border-2"
                      style={{ borderColor: 'var(--accent-color)', color: 'var(--accent-color)' }}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-color)' }} />
                    </div>
                    <span className="px-3 py-1 bg-dark-700 text-xs font-semibold rounded-full text-white/80 inline-block mb-2">
                      {item.year}
                    </span>
                    <h5 className="text-lg font-bold uppercase text-white">{item.title}</h5>
                    <div className="text-sm font-medium mb-2" style={{ color: 'var(--accent-color)' }}>
                      {item.place}
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
