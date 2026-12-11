import styled from 'styled-components';

export const HeroWrap = styled.section`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-top: 8px;
`;

export const NameHeading = styled.h1`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 3.4rem;
  line-height: 1.15;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.colors.ink};

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 2.7rem;
  }
`;

export const BioParagraph = styled.p`
  font-family: ${(props) => props.theme.fonts.sans};
  font-size: 1.7rem;
  line-height: 1.65;
  color: ${(props) => props.theme.colors.inkSecondary};
  max-width: 58ch;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 1.55rem;
  }
`;

export const LinkRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  padding-top: 6px;
`;

export const TextLink = styled.a`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.3rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.accent};
  border-bottom: 1px solid transparent;
  padding-bottom: 1px;
  transition: border-color 0.15s ease;

  &:hover {
    border-bottom-color: ${(props) => props.theme.colors.accent};
  }
`;
