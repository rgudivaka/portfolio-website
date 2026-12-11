import React from 'react';

import { profile } from '../../constants/constants';
import { SectionLabel } from '../../styles/GlobalComponents';
import {
  BottomRow,
  ContactKey,
  ContactLink,
  ContactRow,
  ContactTable,
  FooterWrap,
  TopLink,
} from './FooterStyles';

const Footer = () => (
  <FooterWrap id="contact" aria-labelledby="contact-heading">
    <SectionLabel id="contact-heading">Contact</SectionLabel>

    <ContactTable>
      <ContactRow>
        <ContactKey>Email</ContactKey>
        <ContactLink href={`mailto:${profile.contact.email}`}>
          {profile.contact.email}
        </ContactLink>
      </ContactRow>

      <ContactRow>
        <ContactKey>Phone</ContactKey>
        <ContactLink href={profile.contact.phoneHref}>
          {profile.contact.phoneDisplay}
        </ContactLink>
      </ContactRow>

      <ContactRow>
        <ContactKey>GitHub</ContactKey>
        <ContactLink
          href={profile.contact.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          {profile.contact.githubLabel} ↗
        </ContactLink>
      </ContactRow>

      <ContactRow>
        <ContactKey>LinkedIn</ContactKey>
        <ContactLink
          href={profile.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          {profile.contact.linkedinLabel} ↗
        </ContactLink>
      </ContactRow>
    </ContactTable>

    <BottomRow>
      <TopLink href="#top">Back to top ↑</TopLink>
    </BottomRow>
  </FooterWrap>
);

export default Footer;
