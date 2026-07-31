import styled from "styled-components";

export const Container = styled.header`
  height: 80px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 32px;

  border-bottom: 1px solid rgba(139, 92, 246, 0.2);

  h2 {
    color: ${({ theme }) => theme.colors.text};
  }

  div {
    color: ${({ theme }) => theme.colors.text};
  }
  button {
    background: ${({ theme }) => theme.colors.sidebar};
    color: ${({ theme }) => theme.colors.text};
    border: none;
    font-size: 28px;
  }
`;
