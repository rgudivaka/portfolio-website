import React from 'react';

import { education, experience } from '../../constants/constants';
import {
  ResumeSection,
  SectionLabel,
} from '../../styles/GlobalComponents';
import {
  BulletItem,
  BulletList,
  CompanyBox,
  CompanyHeader,
  CompanyName,
  CompanyStack,
  EduBox,
  EduDegree,
  EduMain,
  EduRow,
  EduSchool,
  LocationText,
  RoleBlock,
  RoleDates,
  RoleHeader,
  RoleTitle,
} from './TimeLineStyles';

export const Experience = () => (
  <ResumeSection id="experience" aria-labelledby="experience-heading">
    <SectionLabel id="experience-heading">Experience</SectionLabel>

    <CompanyStack>
      {experience.map((company) => (
        <CompanyBox key={company.company}>
          <CompanyHeader>
            <CompanyName>{company.company}</CompanyName>
            <LocationText>{company.location}</LocationText>
          </CompanyHeader>

          {company.roles.map((role) => (
            <RoleBlock key={`${company.company}-${role.title}`}>
              <RoleHeader>
                <RoleTitle>{role.title}</RoleTitle>
                <RoleDates>{role.dates}</RoleDates>
              </RoleHeader>
              <BulletList>
                {role.bullets.map((bullet, idx) => (
                  <BulletItem key={idx}>{bullet}</BulletItem>
                ))}
              </BulletList>
            </RoleBlock>
          ))}
        </CompanyBox>
      ))}
    </CompanyStack>
  </ResumeSection>
);

export const Education = () => (
  <ResumeSection id="education" aria-labelledby="education-heading">
    <SectionLabel id="education-heading">Education</SectionLabel>

    <EduBox>
      {education.map((edu) => (
        <EduRow key={edu.school}>
          <EduMain>
            <EduSchool>{edu.school}</EduSchool>
            <EduDegree>{edu.degree}</EduDegree>
          </EduMain>
          <RoleDates>{edu.dates}</RoleDates>
        </EduRow>
      ))}
    </EduBox>
  </ResumeSection>
);

export default Experience;
