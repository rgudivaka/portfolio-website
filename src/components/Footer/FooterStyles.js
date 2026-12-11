import styled from 'styled-components';

export const FooterWrap = styled.footer`
  margin-top: 80px;

  @media ${(props) => props.theme.breakpoints.sm} {
    margin-top: 64px;
  }
`;

export const ContactTable = styled.div`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const ContactRow = styled.div`
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 16px;
  padding: 12px 16px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  align-items: baseline;

  &:last-child {
    border-bottom: none;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: 96px 1fr;
    gap: 10px;
    padding: 11px 14px;
  }
`;

export const ContactKey = styled.span`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.25rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.inkMuted};
`;

export const ContactLink = styled.a`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.35rem;
  color: ${(props) => props.theme.colors.ink};
  word-break: break-word;
  transition: color 0.15s ease;

  &:hover {
    color: ${(props) => props.theme.colors.accent};
  }
`;

export const BottomRow = styled.div`
  display: flex;
  justify-content: flex-end;
  padding-top: 24px;
`;

export const TopLink = styled.a`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.2rem;
  color: ${(props) => props.theme.colors.inkMuted};
  transition: color 0.15s ease;

  &:hover {
    color: ${(props) => props.theme.colors.accent};
  }
`;
