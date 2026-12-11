import styled from 'styled-components';

export const Container = styled.div`
  max-width: 740px;
  width: 100%;
  margin: 0 auto;
  padding: 0 24px 64px;

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 0 18px 52px;
  }
`;

export const MainBoard = styled.main`
  display: flex;
  flex-direction: column;
  gap: 44px;

  @media ${(props) => props.theme.breakpoints.sm} {
    gap: 36px;
  }
`;
