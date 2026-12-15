import React, { useState } from 'react';
import { Layers, ExternalLink } from 'lucide-react';
import { SectionTitle } from '../common/SectionTitle';
import { ProjectModal } from '../common/ProjectModal';
import { ScrollReveal } from '../common/ScrollReveal';
import { projects } from '../../data/portfolioData';

export const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  // Derive unique categories from projects
  const categories = ['ALL', ...new Set(projects.map((p) => p.category.toUpperCase()))];

  // Filter projects based on selected category
  const filteredProjects =
    selectedCategory === 'ALL'
      ? projects
      : projects.filter((p) => p.category.toUpperCase() === selectedCategory);

  return (
    <section className="min-h-screen py-20 px-6 lg:px-20 max-w-7xl mx-auto relative">
      {/* 1. Section Title */}
      <ScrollReveal>
        <SectionTitle title="MY" highlight="PORTFOLIO" bgText="WORKS" />
      </ScrollReveal>

      {/* 2. Category Filter Buttons */}
      <ScrollReveal delay={150}>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6 mb-12">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className="px-5 py-2 rounded-full uppercase text-xs sm:text-sm font-bold tracking-wider transition-all cursor-pointer shadow-md"
                style={{
                  backgroundColor: isActive ? 'var(--accent-color)' : '#1b1b1b',
                  color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--accent-color)' : 'rgba(255, 255, 255, 0.05)',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                  }
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {/* 3. Projects Grid */}
      <ScrollReveal delay={300}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="rounded-2xl overflow-hidden bg-dark-800 border border-white/5 relative group cursor-pointer shadow-xl transition-all duration-300 hover:border-[var(--accent-color)]"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-60 w-full">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/95 via-dark-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-xs font-bold uppercase text-[var(--accent-color)] mb-1">
                    {project.category}
                  </span>
                  <h4 className="text-xl font-extrabold uppercase text-white mb-2">
                    {project.title}
                  </h4>
                  <div className="flex items-center gap-2 text-white/80 text-xs font-semibold">
                    <span>View Details</span>
                    <ExternalLink size={14} style={{ color: 'var(--accent-color)' }} />
                  </div>
                </div>
              </div>

              {/* Card Info (Visible normally) */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase text-[var(--accent-color)]">
                    {project.category}
                  </span>
                  <div 
                    className="w-8 h-8 rounded-full bg-dark-700 flex items-center justify-center text-white/70 group-hover:text-white transition-colors"
                  >
                    <Layers size={16} />
                  </div>
                </div>
                <h3 className="text-lg font-bold uppercase text-white tracking-wide group-hover:text-[var(--accent-color)] transition-colors">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* 4. Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
