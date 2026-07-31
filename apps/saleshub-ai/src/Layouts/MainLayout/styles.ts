import styled from 'styled-components';

export const Container = styled.div`
  display: flex;

  min-height: 100vh;

  background: ${({ theme }) => theme.colors.background};
`;

export const Content = styled.main`
  flex: 1;
`;