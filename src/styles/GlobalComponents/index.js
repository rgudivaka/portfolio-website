import styled from 'styled-components';

export const ResumeSection = styled.section`
  scroll-margin-top: 32px;
`;

export const SectionLabel = styled.h2`
  font-family: ${(props) => props.theme.fonts.mono};
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${(props) => props.theme.colors.ink};
  padding-bottom: 10px;
  margin-bottom: 24px;
  border-bottom: 1.5px solid ${(props) => props.theme.colors.borderStrong};
`;

export const RuledBox = styled.div`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
`;
