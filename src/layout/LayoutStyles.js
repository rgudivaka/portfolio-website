import styled from 'styled-components';

export const Container = styled.div`
  max-width: 740px;
  width: 100%;
  margin: 0 auto;
  padding: 0 24px 96px;

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 0 18px 72px;
  }
`;

export const MainBoard = styled.main`
  display: flex;
  flex-direction: column;
  gap: 80px;

  @media ${(props) => props.theme.breakpoints.sm} {
    gap: 64px;
  }
`;
