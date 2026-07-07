import styled from "styled-components";

export const Container = styled.div`
  padding: 32px;
`;

export const Welcome = styled.div`
  margin-bottom: 32px;

  h1 {
    color: ${({ theme }) => theme.colors.text};
    font-size: 32px;
  }

  p {
    margin-top: 8px;
    color: #94a3b8;
  }
`;

export const Cards = styled.div`
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 20px;

`;

export const Charts = styled.div`
  margin-top: 24px;

  display: grid;

  grid-template-columns: 2fr 1fr;

  gap: 20px;
`;

export const ChartCard = styled.div`
  height: 380px;

  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};

  border: 1px solid rgba(188, 164, 245, 0.15);

  border-radius: 20px;

  padding: 24px;
`;
