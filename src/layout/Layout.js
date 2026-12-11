import React from 'react';

import Footer from '../components/Footer/Footer';
import Header from '../components/Header/Header';
import { Container, MainBoard } from './LayoutStyles';

export const Layout = ({ children }) => {
  return (
    <Container id="top">
      <Header />
      <MainBoard>{children}</MainBoard>
      <Footer />
    </Container>
  );
};
