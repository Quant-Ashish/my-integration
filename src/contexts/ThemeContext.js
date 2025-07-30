import {
  createContext, useContext, useState, useEffect, useMemo,
} from 'react';
import theme from '../constants/theme';

const ThemeContext = createContext();

// eslint-disable-next-line react/prop-types
export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState(theme);

  useEffect(() => {
    Object.keys(currentTheme).forEach((key) => {
      document.documentElement.style.setProperty(`--${key}`, currentTheme[key]);
    });
  }, [currentTheme]);

  const setTheme = useMemo(() => ({ setCurrentTheme }), []);

  return (
    <ThemeContext.Provider value={setTheme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
