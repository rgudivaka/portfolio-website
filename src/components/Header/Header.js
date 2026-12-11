import React from 'react';
import Link from 'next/link';

import { profile } from '../../constants/constants';
import { HeaderBar, NavLink, NavList, SiteTitle } from './HeaderStyles';

const Header = () => (
  <HeaderBar>
    <Link href="/" passHref>
      <SiteTitle>{profile.name}</SiteTitle>
    </Link>

    <nav aria-label="Primary navigation">
      <NavList>
        <li>
          <NavLink href="#experience">Experience</NavLink>
        </li>
        <li>
          <NavLink href="#projects">Projects</NavLink>
        </li>
        <li>
          <NavLink href="#skills">Skills</NavLink>
        </li>
        <li>
          <NavLink href="#education">Education</NavLink>
        </li>
        <li>
          <NavLink href="#contact">Contact</NavLink>
        </li>
      </NavList>
    </nav>
  </HeaderBar>
);

export default Header;
