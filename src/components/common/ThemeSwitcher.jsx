import React, { useState, useEffect, useRef } from 'react';
import { Settings, X, Check } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { themeColors } from '../../data/themeColors';

export const ThemeSwitcher = () => {
  const { currentAccent, setAccentColor } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef(null);

  // Close panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={panelRef} className="fixed top-6 left-6 z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Color Switcher"
        className="w-12 h-12 rounded-full bg-dark-700 flex items-center justify-center hover:rotate-90 transition-transform duration-300 cursor-pointer border border-white/10 shadow-lg text-white group"
      >
        <Settings size={22} className="text-white group-hover:text-[var(--accent-color)] transition-colors" />
      </button>

      {/* Expanded Panel */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-64 bg-dark-800 border border-white/10 rounded-xl p-5 shadow-2xl animate-scaleUp backdrop-blur-lg">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-white">
              COLOR SWITCHER
            </h4>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/60 hover:text-white transition-colors cursor-pointer"
              aria-label="Close panel"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-3 py-1">
            {themeColors.map((color) => {
              const isActive = currentAccent.id === color.id;
              return (
                <button
                  key={color.id}
                  onClick={() => {
                    setAccentColor(color);
                  }}
                  title={color.name}
                  aria-label={color.name}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 cursor-pointer relative shadow-md"
                  style={{ backgroundColor: color.hex }}
                >
                  {isActive && (
                    <Check size={16} className="text-white drop-shadow-md" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
