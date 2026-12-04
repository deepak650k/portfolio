import React, { createContext, useContext, useState, useEffect } from 'react';
import { THEMES, DEFAULT_THEME_ID, applyThemeVariables } from '../utils/themes';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [colorTheme, setColorThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-color-theme');
      if (saved && THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {}
    return DEFAULT_THEME_ID;
  });

  // Apple.com/in uses crisp light canvas with alternating pure-black flagship bands by default
  const [darkMode, setDarkModeState] = useState(() => {
    try {
      const saved = localStorage.getItem('apple-portfolio-appearance');
      if (saved) {
        return saved === 'dark';
      }
    } catch {}
    return false;
  });

  useEffect(() => {
    applyThemeVariables(colorTheme);
    try {
      localStorage.setItem('portfolio-color-theme', colorTheme);
    } catch {}
  }, [colorTheme]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      try {
        localStorage.setItem('apple-portfolio-appearance', 'dark');
      } catch {}
    } else {
      document.documentElement.classList.remove('dark');
      try {
        localStorage.setItem('apple-portfolio-appearance', 'light');
      } catch {}
    }
  }, [darkMode]);

  const setColorTheme = (id) => {
    if (THEMES.some((t) => t.id === id)) {
      setColorThemeState(id);
    }
  };

  const toggleDarkMode = () => {
    setDarkModeState((prev) => !prev);
  };

  const setDarkMode = (val) => {
    setDarkModeState(val);
  };

  const activeTheme = THEMES.find((t) => t.id === colorTheme) || THEMES[0];

  return (
    <ThemeContext.Provider
      value={{
        colorTheme,
        setColorTheme,
        darkMode,
        setDarkMode,
        toggleDarkMode,
        themes: THEMES,
        activeTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
