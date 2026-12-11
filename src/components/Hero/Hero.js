import React from 'react';

import { profile } from '../../constants/constants';
import {
  BioParagraph,
  HeroWrap,
  LinkRow,
  NameHeading,
  TextLink,
} from './HeroStyles';

const Hero = () => (
  <HeroWrap aria-label="Introduction">
    <NameHeading>{profile.name}</NameHeading>
    <BioParagraph>{profile.bio}</BioParagraph>
    <LinkRow>
      <TextLink
        href={profile.contact.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub ↗
      </TextLink>
      <TextLink
        href={profile.contact.linkedin}
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn ↗
      </TextLink>
      <TextLink href={`mailto:${profile.contact.email}`}>
        {profile.contact.email}
      </TextLink>
    </LinkRow>
  </HeroWrap>
);

export default Hero;