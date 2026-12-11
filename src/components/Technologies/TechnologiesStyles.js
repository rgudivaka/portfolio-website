import styled from 'styled-components';

export const SkillsTable = styled.div`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const SkillRow = styled.div`
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 16px;
  padding: 13px 16px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  align-items: baseline;

  &:last-child {
    border-bottom: none;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: 1fr;
    gap: 6px;
    padding: 12px 14px;
  }
`;

export const CategoryCell = styled.span`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.25rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.inkMuted};
`;

export const ItemsCell = styled.span`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.35rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.ink};
`;
