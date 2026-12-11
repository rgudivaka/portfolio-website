import { createGlobalStyle } from 'styled-components';
import { normalize } from 'styled-normalize';

const GlobalStyles = createGlobalStyle`
  ${normalize};

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 62.5%;
    scroll-behavior: smooth;
    background-color: ${(props) => props.theme.colors.bg};
  }

  body {
    font-family: ${(props) => props.theme.fonts.sans};
    font-size: 1.55rem;
    line-height: 1.65;
    background-color: ${(props) => props.theme.colors.bg};
    color: ${(props) => props.theme.colors.ink};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  ul, ol, li {
    list-style: none;
  }

  ::selection {
    background: ${(props) => props.theme.colors.accent};
    color: #FFFFFF;
  }

  :focus-visible {
    outline: 2px solid ${(props) => props.theme.colors.accent};
    outline-offset: 2px;
  }
`;

export default GlobalStyles;