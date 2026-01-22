import React from 'react';
import { projects } from '../data/mock';
import { ExternalLink, FileText, Award } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

const Projects = () => {
  return (
    <section id="projects" className="py-24 lg:py-32 bg-gradient-to-b from-white to-rose-50/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-sm uppercase tracking-widest text-rose-400 font-medium">Projects</span>
          <h2 
            className="text-4xl md:text-5xl font-light text-gray-900 mt-4"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Research & Development
          </h2>
          <p className="text-gray-500 mt-4 text-lg max-w-2xl">
            Published research and impactful projects in healthcare AI and machine learning
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-500"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <Badge className="bg-sky-50 text-sky-600 border-0 mb-4">
                    {project.category}
                  </Badge>
                  <h3 className="text-2xl font-medium text-gray-900 mb-2 group-hover:text-rose-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-500">{project.subtitle}</p>
                </div>
                {project.published && (
                  <div className="flex-shrink-0 w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                    <Award className="text-rose-400" size={24} />
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {project.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
                    {highlight}
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, idx) => (
                  <Badge key={idx} variant="outline" className="bg-gray-50 border-gray-200 text-gray-600">
                    {tech}
                  </Badge>
                ))}
              </div>

              {/* Publication Info */}
              {project.published && (
                <div className="pt-6 border-t border-gray-100">
                  <div className="flex items-start gap-3">
                    <FileText className="text-rose-400 flex-shrink-0 mt-0.5" size={18} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Published in</p>
                      <p className="text-sm text-gray-500">{project.journal}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
