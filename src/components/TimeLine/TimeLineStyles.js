import styled from 'styled-components';

export const CompanyStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const CompanyBox = styled.article`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const CompanyHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 16px;
  background: ${(props) => props.theme.colors.surfaceMuted};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

export const CompanyName = styled.h3`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.45rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.ink};
`;

export const LocationText = styled.span`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.2rem;
  color: ${(props) => props.theme.colors.inkMuted};
`;

export const RoleBlock = styled.div`
  padding: 16px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  &:last-child {
    border-bottom: none;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 14px;
  }
`;

export const RoleHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 10px;
`;

export const RoleTitle = styled.span`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.ink};
`;

export const RoleDates = styled.span`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.2rem;
  font-variant-numeric: tabular-nums;
  color: ${(props) => props.theme.colors.inkMuted};
`;

export const BulletList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

export const BulletItem = styled.li`
  position: relative;
  padding-left: 16px;
  font-size: 1.45rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.inkSecondary};

  &::before {
    content: '–';
    position: absolute;
    left: 0;
    color: ${(props) => props.theme.colors.inkMuted};
  }
`;

export const EduBox = styled.div`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const EduRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px;
`;

export const EduMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const EduSchool = styled.span`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.45rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.ink};
`;

export const EduDegree = styled.span`
  font-size: 1.5rem;
  color: ${(props) => props.theme.colors.inkSecondary};
`;
