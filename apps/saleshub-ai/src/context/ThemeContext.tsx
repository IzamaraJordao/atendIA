import { createContext, useContext, useState, type ReactNode } from "react";

interface ThemeContextData {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext({} as ThemeContextData);

export function ThemeProviderCustom({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(
    localStorage.getItem("theme") !== "light",
  );
  function toggleTheme() {
    setIsDark((prev) => {
      const newValue = !prev;

      localStorage.setItem("theme", newValue ? "dark" : "light");

      return newValue;
    });
  }

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useThemeContext() {
  return useContext(ThemeContext);
}
