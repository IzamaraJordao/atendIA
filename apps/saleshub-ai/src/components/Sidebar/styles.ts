import styled from "styled-components";

interface ContainerProps {
  collapsed: boolean;
}

export const Container = styled.aside<ContainerProps>`
  width: ${({ collapsed }) => (collapsed ? "90px" : "280px")};

  height: 100vh;

  background: ${({ theme }) => theme.colors.sidebar};

  border-right: 1px solid ${({ theme }) => theme.colors.border};

  padding: 24px;

  transition: all 0.3s ease;
`;

interface LogoProps {
  collapsed: boolean;
}

export const Logo = styled.h1<LogoProps>`
  color: ${({ theme }) => theme.colors.text};

  font-size: ${({ collapsed }) => (collapsed ? "0px" : "32px")};

  transition: all 0.3s ease;

  overflow: hidden;
  white-space: nowrap;

  span {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Menu = styled.div`
  margin-top: 60px;

  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const MenuItem = styled.button`
  width: 100%;

  display: flex;
  align-items: center;
  gap: 12px;

  padding: 14px;

  background: transparent;

  border: none;

  color: ${({ theme }) => theme.colors.text};

  border-radius: 12px;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: rgba(139, 92, 246, 0.15);
    color: ${({ theme }) => theme.colors.text};
  }

  svg {
    font-size: 18px;
  }
`;
export const ToggleButton = styled.button`
  width: 100%;

  display: flex;
  justify-content: flex-start;

  background: transparent;
  border: none;

  cursor: pointer;

  color: ${({ theme }) => theme.colors.text};

  font-size: 22px;
`;