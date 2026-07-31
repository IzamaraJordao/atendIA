import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    width: 100%;
    min-height: 100vh;
  }

  body {
  background: ${({ theme }) => theme.colors.background};
    overflow-x: hidden;
    font-family: Inter, sans-serif;
  }

  button,
  input {
    font-family: inherit;
  }
`;
