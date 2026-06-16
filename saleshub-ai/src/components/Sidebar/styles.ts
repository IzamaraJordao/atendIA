import styled from 'styled-components';

export const Container = styled.aside`
  width: 280px;
  height: 100vh;

  background: #0f172a;

  border-right: 1px solid rgba(139, 92, 246, 0.2);

  padding: 32px 24px;
`;

export const Logo = styled.h1`
  color: white;
  font-size: 32px;

  span {
    color: #8b5cf6;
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

  color: #94a3b8;

  border-radius: 12px;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: rgba(139, 92, 246, 0.15);
    color: white;
  }

  svg {
    font-size: 18px;
  }
`;