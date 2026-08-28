import styled from "styled-components";

export const Container = styled.div`
  padding: 32px;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 30px;
`;

export const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 6px;
`;

export const Actions = styled.div`
  display: flex;
`;

export const NewButton = styled.button`
  height: 46px;

  padding: 0 22px;

  border: none;

  border-radius: 10px;

  background: #7f56d9;

  color: white;

  display: flex;

  align-items: center;

  gap: 10px;

  cursor: pointer;

  font-weight: 600;

  transition: 0.2s;

  &:hover {
    background: #6b44c8;
  }
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.card};

  border: 1px solid ${({ theme }) => theme.colors.border};

  border-radius: 16px;

  padding: 20px;

  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.05);
`;

export const Filters = styled.div`
  display: flex;
  gap: 12px;

  margin-bottom: 20px;
`;

export const SearchInput = styled.input`
  flex: 1;

  height: 44px;

  padding: 0 16px;

  border-radius: 10px;

  border: 1px solid ${({ theme }) => theme.colors.border};

  background: ${({ theme }) => theme.colors.background};

  color: ${({ theme }) => theme.colors.text};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

export const StatusSelect = styled.select`
  height: 44px;

  padding: 0 16px;

  border-radius: 10px;

  border: 1px solid ${({ theme }) => theme.colors.border};

  background: ${({ theme }) => theme.colors.background};

  color: ${({ theme }) => theme.colors.text};
`;

export const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  margin-top: 20px;
`;

export const PaginationControls = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const PageInfo = styled.span`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 14px;
`;

export const PageButton = styled.button`
  height: 36px;

  padding: 0 16px;

  border-radius: 8px;

  border: 1px solid ${({ theme }) => theme.colors.border};

  background: transparent;

  color: ${({ theme }) => theme.colors.text};

  cursor: pointer;

  transition: 0.2s;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:not(:disabled):hover {
    background: rgba(139, 92, 246, 0.15);
  }
`;