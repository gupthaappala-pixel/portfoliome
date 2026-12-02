import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import ProjectCard from './ProjectCard';
import ProjectFilter from './ProjectFilter';
import ProjectModal from './ProjectModal';
import PROJECTS from '../../data/projects';
import { Section } from '../common/Section';
import { Container } from '../common/Container';
import { SectionTitle } from '../common/SectionTitle';
import { Button } from '../common/Button';

export const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedModalProject, setSelectedModalProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.category.toLowerCase() === activeCategory.toLowerCase() ||
        p.technologies.some((t) => t.toLowerCase() === activeCategory.toLowerCase())
    );
  }, [activeCategory]);

  return (
    <Section id="projects">
      <Container>
        <SectionTitle
          badge="03 // Engineering Case Studies"
          title="PROJECTS"
          subtitle="(click any project card to inspect architecture, stack & live deployments)"
        />

        {/* Category Filters */}
        <ProjectFilter
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* 3d-portfolio style edge-to-edge aspect-[3/2] project gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mt-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onViewCaseStudy={(proj) => setSelectedModalProject(proj)}
            />
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="mt-16 text-center">
          <Link to="/projects">
            <Button variant="outline" size="lg" icon={FaArrowRight}>
              Explore Complete Archive
            </Button>
          </Link>
        </div>

        {/* Case Study Detail Modal */}
        {selectedModalProject && (
          <ProjectModal
            project={selectedModalProject}
            onClose={() => setSelectedModalProject(null)}
          />
        )}
      </Container>
    </Section>
  );
};

export default ProjectsSection;
