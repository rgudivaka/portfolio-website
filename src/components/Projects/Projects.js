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
  ProjectCopy,
  ProjectList,
  ProjectName,
  RepoLink,
  RoleLine,
  StackLine,
  StackTag,
  Thumb,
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

          <CardBody $hasImage={Boolean(project.image)}>
            <ProjectCopy>
              <RoleLine>{project.role}</RoleLine>
              <Description>{project.description}</Description>
              <StackLine aria-label="Technologies used">
                {project.tags.map((tag) => (
                  <StackTag key={tag}>{tag}</StackTag>
                ))}
              </StackLine>
            </ProjectCopy>

            {project.image && (
              <Thumb
                src={project.image}
                alt={`${project.title} screenshot`}
              />
            )}
          </CardBody>
        </ProjectCard>
      ))}
    </ProjectList>
  </ResumeSection>
);

export default Projects;