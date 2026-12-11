import React from 'react';

import { skillGroups } from '../../constants/constants';
import {
  ResumeSection,
  SectionLabel,
} from '../../styles/GlobalComponents';
import {
  CategoryCell,
  ItemsCell,
  SkillRow,
  SkillsTable,
} from './TechnologiesStyles';

const Technologies = () => (
  <ResumeSection id="skills" aria-labelledby="skills-heading">
    <SectionLabel id="skills-heading">Skills</SectionLabel>

    <SkillsTable>
      {skillGroups.map((group) => (
        <SkillRow key={group.category}>
          <CategoryCell>{group.category}</CategoryCell>
          <ItemsCell>{group.items.join(' · ')}</ItemsCell>
        </SkillRow>
      ))}
    </SkillsTable>
  </ResumeSection>
);

export default Technologies;
