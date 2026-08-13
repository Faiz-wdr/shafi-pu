import React from 'react';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const projectsData = portfolioData.projects;

  return (
    <section id="projects" className="py-20 md:py-32 bg-portfolioSurface border-b border-portfolioBorder">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Label */}
        <div className="flex items-center gap-2 mb-12">
          <span className="w-2 h-2 rounded-full bg-accentGreen" />
          <span className="text-xs font-bold text-portfolioTextSecondary uppercase tracking-widest">Featured Projects</span>
        </div>

        {/* Section Title */}
        <div className="max-w-2xl mb-16 text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-portfolioTextPrimary mb-4">
            Analytics Case Studies
          </h2>
          <p className="text-base text-portfolioTextSecondary font-medium leading-relaxed">
            A selection of projects where I used data to answer questions, uncover hidden patterns, and support better corporate decisions.
          </p>
        </div>

        {/* Editorial Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
