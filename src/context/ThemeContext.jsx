import React, { useState, useEffect } from 'react';
import { themeColors } from '../data/themeColors';
import { ThemeContext } from './themeContextInstance';

export const ThemeProvider = ({ children }) => {
  const [currentAccent, setCurrentAccent] = useState(() => {
    try {
      const savedId = localStorage.getItem('tunis_theme_accent');
      if (savedId) {
        const found = themeColors.find((c) => c.id === savedId || c.hex === savedId);
        if (found) return found;
      }
    } catch (e) {
      console.error('Failed to load theme from localStorage', e);
    }
    return themeColors[0];
  });

  useEffect(() => {
    if (currentAccent && currentAccent.hex) {
      document.documentElement.style.setProperty('--accent-color', currentAccent.hex);
      document.documentElement.style.setProperty(
        '--accent-hover',
        currentAccent.hoverHex || currentAccent.hex
      );
      try {
        localStorage.setItem('tunis_theme_accent', currentAccent.id);
      } catch (e) {
        console.error('Failed to save theme to localStorage', e);
      }
    }
  }, [currentAccent]);

  const setAccentColor = (colorObject) => {
    if (colorObject && colorObject.hex) {
      setCurrentAccent(colorObject);
    }
  };

  return (
    <ThemeContext.Provider value={{ currentAccent, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
};
