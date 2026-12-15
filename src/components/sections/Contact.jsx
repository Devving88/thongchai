import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SectionTitle } from '../common/SectionTitle';
import { ScrollReveal } from '../common/ScrollReveal';
import { personalInfo } from '../../data/portfolioData';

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

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const socialIcons = {
    github: GithubIcon,
    facebook: FacebookIcon,
    email: MailIcon,
    linkedin: LinkedinIcon,
    twitter: TwitterIcon,
    dribbble: DribbbleIcon,
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.details.Email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: `[Portfolio Contact] ${formData.subject}`,
          _template: 'table',
        }),
      });

      const data = await response.json();
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Failed to send message');
      }

      setIsSubmitted(true);
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // Fallback if confetti is not available
      }
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 6000);
    } catch (err) {
      setErrorMessage(
        err?.message || `Unable to send message right now. Please email ${personalInfo.details.Email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen py-20 px-6 lg:px-20 max-w-7xl mx-auto relative">
      {/* 1. Section Title */}
      <ScrollReveal>
        <SectionTitle title="GET IN" highlight="TOUCH" bgText="CONTACT" />
      </ScrollReveal>

      {/* 2. Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
        {/* Left Column: Info & Socials */}
        <ScrollReveal delay={150} className="lg:col-span-5 space-y-8">
          <div>
            <h3 className="text-2xl font-bold uppercase text-white tracking-wide">
              DON'T BE SHY !
            </h3>
            <p className="text-white/70 leading-relaxed text-base mt-4">
              Feel free to get in touch with me. I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            {/* Contact List Cards */}
            <div className="space-y-6 mt-8">
              {/* Email */}
              <div className="flex items-start gap-5">
                <div 
                  className="w-14 h-14 rounded-2xl bg-dark-800 border border-white/5 flex items-center justify-center shrink-0 shadow-lg"
                  style={{ color: 'var(--accent-color)' }}
                >
                  <Mail size={24} />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-white/50 tracking-wider">
                    MAIL ME
                  </span>
                  <p className="text-base sm:text-lg font-bold text-white mt-1 hover:text-[var(--accent-color)] transition-colors">
                    <a href={`mailto:${personalInfo.details.Email}`}>
                      {personalInfo.details.Email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-5">
                <div 
                  className="w-14 h-14 rounded-2xl bg-dark-800 border border-white/5 flex items-center justify-center shrink-0 shadow-lg"
                  style={{ color: 'var(--accent-color)' }}
                >
                  <Phone size={24} />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-white/50 tracking-wider">
                    CALL ME
                  </span>
                  <p className="text-base sm:text-lg font-bold text-white mt-1 hover:text-[var(--accent-color)] transition-colors">
                    <a href={`tel:${personalInfo.details.Phone}`}>
                      {personalInfo.details.Phone}
                    </a>
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-5">
                <div 
                  className="w-14 h-14 rounded-2xl bg-dark-800 border border-white/5 flex items-center justify-center shrink-0 shadow-lg"
                  style={{ color: 'var(--accent-color)' }}
                >
                  <MapPin size={24} />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-white/50 tracking-wider">
                    ADDRESS
                  </span>
                  <p className="text-base sm:text-lg font-bold text-white mt-1">
                    {personalInfo.details.Address}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-3 pt-6">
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
        </ScrollReveal>

        {/* Right Column: Interactive Form */}
        <ScrollReveal delay={300} className="lg:col-span-7 bg-dark-900/50 p-6 sm:p-8 rounded-3xl border border-white/5 shadow-2xl">
          {/* Success Banner */}
          {isSubmitted && (
            <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3 text-emerald-400 animate-fadeIn">
              <CheckCircle size={22} className="shrink-0" />
              <span className="font-semibold text-sm sm:text-base">
                Thank you! Your message has been sent successfully.
              </span>
            </div>
          )}

          {/* Error Banner */}
          {errorMessage && (
            <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 animate-fadeIn">
              <AlertCircle size={22} className="shrink-0" />
              <span className="font-semibold text-sm sm:text-base">
                {errorMessage}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="YOUR NAME"
                  required
                  className="w-full rounded-full bg-dark-800 border border-white/10 text-white placeholder-white/40 focus:border-[var(--accent-color)] focus:outline-none px-6 py-4 transition-all text-sm"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="YOUR EMAIL"
                  required
                  className="w-full rounded-full bg-dark-800 border border-white/10 text-white placeholder-white/40 focus:border-[var(--accent-color)] focus:outline-none px-6 py-4 transition-all text-sm"
                />
              </div>
            </div>

            <div className="mb-6">
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="YOUR SUBJECT"
                required
                className="w-full rounded-full bg-dark-800 border border-white/10 text-white placeholder-white/40 focus:border-[var(--accent-color)] focus:outline-none px-6 py-4 transition-all text-sm"
              />
            </div>

            <div className="mb-8">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="YOUR MESSAGE"
                rows={5}
                required
                className="w-full rounded-2xl bg-dark-800 border border-white/10 text-white placeholder-white/40 focus:border-[var(--accent-color)] focus:outline-none px-6 py-4 transition-all text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative inline-flex items-center justify-between pl-8 pr-16 py-4 rounded-full border-2 overflow-hidden font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg cursor-pointer w-full sm:w-auto disabled:opacity-70"
              style={{
                borderColor: 'var(--accent-color)',
                color: '#ffffff',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                if (!isSubmitting) e.currentTarget.style.backgroundColor = 'var(--accent-color)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span className="relative z-10">
                {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
              </span>
              <span 
                className="absolute right-0 top-0 bottom-0 w-14 flex items-center justify-center text-white rounded-r-full transition-all duration-300 group-hover:w-full group-hover:bg-transparent"
                style={{ backgroundColor: 'var(--accent-color)' }}
              >
                <Send size={18} className="transform group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
};
