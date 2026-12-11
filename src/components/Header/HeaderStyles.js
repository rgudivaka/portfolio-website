import styled from 'styled-components';

export const HeaderBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 28px 0 18px;
  margin-bottom: 64px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  @media ${(props) => props.theme.breakpoints.sm} {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding: 22px 0 14px;
    margin-bottom: 48px;
  }
`;

export const SiteTitle = styled.a`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${(props) => props.theme.colors.ink};
`;

export const NavList = styled.ul`
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
`;

export const NavLink = styled.a`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.25rem;
  color: ${(props) => props.theme.colors.inkSecondary};
  transition: color 0.15s ease;

  &:hover {
    color: ${(props) => props.theme.colors.accent};
  }
`;