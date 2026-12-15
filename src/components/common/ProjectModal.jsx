import React from 'react';
import { X, ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-dark-800 border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-dark-700 hover:bg-[var(--accent-color)] text-white flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <X size={20} />
        </button>

        {/* Modal Content */}
        <div className="mb-4">
          <span className="text-xs font-bold uppercase text-[var(--accent-color)] tracking-wider">
            {project.category}
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold uppercase text-white mt-1 mb-4 tracking-wide">
            {project.title}
          </h3>
        </div>

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-56 sm:h-72 object-cover rounded-xl mb-6 border border-white/5"
        />

        <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Meta Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 pt-6 border-t border-white/5">
          <div>
            <span className="text-xs uppercase font-semibold text-white/50 block mb-1">
              Client
            </span>
            <span className="text-sm font-bold text-white">
              {project.client || 'N/A'}
            </span>
          </div>
          <div>
            <span className="text-xs uppercase font-semibold text-white/50 block mb-2">
              Technologies
            </span>
            <div className="flex flex-wrap gap-2">
              {(project.techStack || project.technologies || []).map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-dark-700 text-xs font-semibold rounded-md text-white/80 border border-white/5"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[var(--accent-color)] hover:opacity-90 text-white font-bold px-5 py-2.5 rounded-full inline-flex items-center gap-2 text-sm transition-opacity shadow-lg"
            >
              <span>PREVIEW</span>
              <ExternalLink size={16} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-dark-700 hover:bg-dark-600 text-white font-bold px-5 py-2.5 rounded-full inline-flex items-center gap-2 text-sm transition-colors shadow-lg"
            >
              <span>GITHUB</span>
              <GithubIcon size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
