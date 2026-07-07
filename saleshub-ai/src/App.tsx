import { ThemeProvider } from "styled-components";

import { darkTheme, lightTheme } from "./styles/theme";

import { ThemeProviderCustom, useThemeContext } from "./context/ThemeContext";
import { AppRoutes } from "./routes";
import { GlobalStyle } from "./styles/global";

function AppContent() {
  const { isDark } = useThemeContext();

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <GlobalStyle/>
      <AppRoutes />
    </ThemeProvider>
  );
}

function App() {
  return (
    <ThemeProviderCustom>
      <AppContent />
    </ThemeProviderCustom>
  );
}

export default App;
