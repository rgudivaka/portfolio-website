import React from 'react';

import { projects } from '../../constants/constants';
import {
  ResumeSection,
  SectionLabel,
} from '../../styles/GlobalComponents';
import {
  CardBody,
  CardTopRow,
  DateLabel,
  Description,
  ProjectCard,
  ProjectList,
  ProjectName,
  RepoLink,
  TopRight,
} from './ProjectsStyles';

const Projects = () => (
  <ResumeSection id="projects" aria-labelledby="projects-heading">
    <SectionLabel id="projects-heading">Projects</SectionLabel>

    <ProjectList>
      {projects.map((project) => (
        <ProjectCard key={project.id}>
          <CardTopRow>
            <ProjectName>{project.title}</ProjectName>
            <TopRight>
              <DateLabel>{project.dates}</DateLabel>
              {project.source && (
                <RepoLink
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </RepoLink>
              )}
            </TopRight>
          </CardTopRow>

          <CardBody>
            <Description>{project.description}</Description>
          </CardBody>
        </ProjectCard>
      ))}
    </ProjectList>
  </ResumeSection>
);

export default Projects;