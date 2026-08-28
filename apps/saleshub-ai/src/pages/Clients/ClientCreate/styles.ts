import styled, { css } from "styled-components";

export const Container = styled.div`
  padding: 32px;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

export const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;

  height: 44px;
  padding: 0 18px;

  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.card};

  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};

  cursor: pointer;
  transition: .2s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 24px;
  color: ${({ theme }) => theme.colors.text};
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;

  margin-bottom: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 8px;
`;

export const ErrorText = styled.span`
  margin-top: 6px;
  font-size: 13px;
  color: #ef4444;
`;

export const Input = styled.input`
  height: 48px;
  padding: 0 16px;

  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;

  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};

  font-size: 15px;

  transition: .2s;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(139, 92, 246, .15);
  }
`;

export const Select = styled.select`
  height: 48px;
  padding: 0 16px;

  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;

  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};

  font-size: 15px;

  transition: .2s;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(139, 92, 246, .15);
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  min-height: 130px;

  padding: 16px;

  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;

  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};

  resize: vertical;

  font-size: 15px;

  transition: .2s;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(139, 92, 246, .15);
  }
`;

interface ButtonProps {
  primary?: boolean;
}

export const Button = styled.button<ButtonProps>`
  height: 48px;
  padding: 0 28px;

  border-radius: 10px;
  border: none;

  font-weight: 600;
  font-size: 15px;

  cursor: pointer;

  transition: .2s;

  ${({ primary, theme }) =>
    primary
      ? css`
          background: ${theme.colors.primary};
          color: white;

          &:hover {
            opacity: 0.9;
          }
        `
      : css`
          background: ${theme.colors.background};
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.border};

          &:hover {
            border-color: ${theme.colors.primary};
          }
        `}
`;