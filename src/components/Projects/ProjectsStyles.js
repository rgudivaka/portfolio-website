import styled from 'styled-components';

export const ProjectList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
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
  padding: 11px 16px;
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
  grid-template-columns: ${(props) => (props.$hasImage ? '1fr 148px' : '1fr')};
  gap: 20px;
  padding: 16px;
  align-items: start;

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: 1fr;
    gap: 14px;
    padding: 14px;
  }
`;

export const ProjectCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const RoleLine = styled.span`
  font-size: 1.45rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.ink};
`;

export const Description = styled.p`
  font-size: 1.45rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.inkSecondary};
`;

export const StackLine = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

export const StackTag = styled.li`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.15rem;
  padding: 2px 8px;
  background: ${(props) => props.theme.colors.bg};
  border: 1px solid ${(props) => props.theme.colors.border};
  color: ${(props) => props.theme.colors.inkSecondary};
`;

export const Thumb = styled.img`
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
  border: 1px solid ${(props) => props.theme.colors.border};

  @media ${(props) => props.theme.breakpoints.sm} {
    max-width: 160px;
  }
`;