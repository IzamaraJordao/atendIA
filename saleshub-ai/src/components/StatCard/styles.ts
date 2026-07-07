import styled from 'styled-components';

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.background};

  border: 2px solid rgba(241, 102, 9, 0.15);

  backdrop-filter: blur(12px);

  border-radius: 20px;

  padding: 24px;

  transition: .3s;

  &:hover {
    transform: translateY(-4px);

    border-color: #8b5cf6;
  }

  h2 {
    color: ${({ theme }) => theme.colors.text};
    margin-top: 20px;
    font-size: 36px;
  }

  small {
    color: #22c55e;
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;

  span {
    color: ${({ theme }) => theme.colors.text};
  }

  svg {
    color: #8b5cf6;
    font-size: 22px;
  }
`;