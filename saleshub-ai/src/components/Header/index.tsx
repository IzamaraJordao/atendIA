import { Container } from "./styles";
import { CiLight,CiDark } from "react-icons/ci";

import { useThemeContext } from "../../context/ThemeContext";

export function Header() {
  const { isDark, toggleTheme } = useThemeContext();
  return (
    <Container>
      <h2>Dashboard</h2>

      <div>Izamara</div>
      <button onClick={toggleTheme}>
        {isDark ? <CiDark /> : <CiLight />}
      </button>
    </Container>
  );
}
