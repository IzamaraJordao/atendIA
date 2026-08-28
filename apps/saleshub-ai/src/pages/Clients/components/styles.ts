import styled from "styled-components";

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const TR = styled.tr``;

export const TH = styled.th`
  text-align: left;

  padding: 16px;

  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: 14px;
`;

export const TD = styled.td`
  padding: 18px 16px;

  color: ${({ theme }) => theme.colors.text};

  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Empty = styled.div`
  padding: 60px;

  text-align: center;

  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const ActionsCell = styled.div`
  display: flex;
  gap: 8px;
`;

export const ActionButton = styled.button`
  width: 34px;
  height: 34px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;

  background: transparent;
  color: ${({ theme }) => theme.colors.text};

  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: rgba(139, 92, 246, 0.15);
  }

  &.danger:hover {
    background: rgba(239, 68, 68, 0.15);
    color: #ef4444;
  }
`;