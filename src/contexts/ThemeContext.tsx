import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeName = 'professional' | 'galaxy' | 'tech' | 'minimalist' | 'math' | 'stock' | 'glass';
export type ColorMode = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeName;
  colorMode: ColorMode;
  setTheme: (theme: ThemeName) => void;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const themeConfig: Record<ThemeName, { 
  name: string; 
  description: string; 
  darkOnly?: boolean;
  icon: string;
}> = {
  professional: { 
    name: 'Professional', 
    description: 'Clean navy/slate aesthetic',
    icon: '💼'
  },
  galaxy: { 
    name: 'Black Hole', 
    description: 'Orbital geometry in cosmic violet',
    darkOnly: true,
    icon: '🌌'
  },
  tech: { 
    name: 'Tech', 
    description: 'Modern emerald/green circuits',
    icon: '💻'
  },
  minimalist: { 
    name: 'Minimalist', 
    description: 'Pure black/white geometry',
    icon: '⬜'
  },
  math: { 
    name: 'Math', 
    description: 'Academic gold/amber',
    icon: '📐'
  },
  stock: { 
    name: 'Stock', 
    description: 'Financial cyan/teal',
    icon: '📈'
  },
  glass: { 
    name: 'Glass', 
    description: 'Frosted glassmorphism',
    icon: '🔮'
  },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('portfolio-theme') as ThemeName) || 'professional';
    }
    return 'professional';
  });

  const [colorMode, setColorModeState] = useState<ColorMode>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('portfolio-color-mode') as ColorMode;
      if (stored) return stored;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // Set theme attribute
    root.setAttribute('data-theme', theme);
    
    // Handle dark mode
    if (themeConfig[theme].darkOnly || colorMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Persist to localStorage
    localStorage.setItem('portfolio-theme', theme);
    localStorage.setItem('portfolio-color-mode', colorMode);
  }, [theme, colorMode]);

  const setTheme = (newTheme: ThemeName) => {
    setThemeState(newTheme);
    // If switching to dark-only theme, force dark mode
    if (themeConfig[newTheme].darkOnly) {
      setColorModeState('dark');
    }
  };

  const setColorMode = (mode: ColorMode) => {
    // Don't allow light mode for dark-only themes
    if (themeConfig[theme].darkOnly && mode === 'light') return;
    setColorModeState(mode);
  };

  const toggleColorMode = () => {
    if (themeConfig[theme].darkOnly) return;
    setColorModeState(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, colorMode, setTheme, setColorMode, toggleColorMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
