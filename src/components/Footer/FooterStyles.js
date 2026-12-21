import styled from 'styled-components';

export const FooterWrap = styled.footer`
  margin-top: 28px;
`;

export const BottomRow = styled.div`
  display: flex;
  justify-content: flex-end;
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
