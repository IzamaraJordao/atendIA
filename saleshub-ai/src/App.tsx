import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import { AppRoutes } from './routes';
import { GlobalStyle } from './styles/global';
function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <AppRoutes />
    </ThemeProvider>
  );
}

export default App;