import React from 'react';
import { Home, User, Briefcase, Mail } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'HOME', icon: Home },
  { id: 'about', label: 'ABOUT', icon: User },
  { id: 'portfolio', label: 'PORTFOLIO', icon: Briefcase },
  { id: 'contact', label: 'CONTACT', icon: Mail },
];

export const Navbar = ({ activeTab, scrollToSection, setActiveTab }) => {
  const handleNavClick = (id) => {
    if (scrollToSection) {
      scrollToSection(id);
    } else if (setActiveTab) {
      setActiveTab(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop Floating Dock (Right Side) */}
      <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col gap-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              aria-label={item.label}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 relative group cursor-pointer shadow-lg"
              style={{
                backgroundColor: isActive ? 'var(--accent-color)' : '#2b2a2a',
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'var(--accent-color)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = '#2b2a2a';
              }}
            >
              <Icon
                size={20}
                className={`transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-white/70 group-hover:text-white'
                }`}
              />
              {/* Tooltip on hover (desktop) */}
              <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-md bg-[var(--accent-color)] text-white text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-md">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile / Tablet Bottom Dock */}
      <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex flex-row gap-3 sm:gap-4 bg-dark-800/90 backdrop-blur-md px-4 py-2.5 sm:px-5 sm:py-3 rounded-full border border-white/10 shadow-2xl">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              aria-label={item.label}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 relative group cursor-pointer"
              style={{
                backgroundColor: isActive ? 'var(--accent-color)' : '#2b2a2a',
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'var(--accent-color)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = '#2b2a2a';
              }}
            >
              <Icon
                size={18}
                className={`transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-white/70 group-hover:text-white'
                }`}
              />
            </button>
          );
        })}
      </div>
    </>
  );
};
