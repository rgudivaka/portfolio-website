import styled from 'styled-components';

export const ProjectList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ProjectCard = styled.article`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const CardTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 16px;
  background: ${(props) => props.theme.colors.surfaceMuted};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

export const ProjectName = styled.h3`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.45rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.ink};
`;

export const TopRight = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const DateLabel = styled.span`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.2rem;
  font-variant-numeric: tabular-nums;
  color: ${(props) => props.theme.colors.inkMuted};
`;

export const RepoLink = styled.a`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.25rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.accent};
  border-bottom: 1px solid transparent;

  &:hover {
    border-bottom-color: ${(props) => props.theme.colors.accent};
  }
`;

export const CardBody = styled.div`
  display: grid;
  grid-template-columns: ${(props) => (props.$hasImage ? '1fr 128px' : '1fr')};
  gap: 18px;
  padding: 14px 16px;
  align-items: center;

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 12px 14px;
  }
`;

export const Description = styled.p`
  font-size: 1.45rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.inkSecondary};
`;

export const Thumb = styled.img`
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
  border: 1px solid ${(props) => props.theme.colors.border};

  @media ${(props) => props.theme.breakpoints.sm} {
    max-width: 140px;
  }
`;