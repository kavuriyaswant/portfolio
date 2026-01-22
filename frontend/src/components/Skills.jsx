import React from 'react';
import { skills } from '../data/mock';
import { Code2, Globe, Brain, Cloud, Database, Wrench } from 'lucide-react';

const skillCategories = [
  { key: 'languages', label: 'Languages', icon: Code2, color: 'bg-sky-400' },
  { key: 'webTech', label: 'Web Technologies', icon: Globe, color: 'bg-rose-400' },
  { key: 'mlTools', label: 'ML & Data Science', icon: Brain, color: 'bg-violet-400' },
  { key: 'cloud', label: 'Cloud & DevOps', icon: Cloud, color: 'bg-amber-400' },
  { key: 'databases', label: 'Databases', icon: Database, color: 'bg-emerald-400' },
  { key: 'tools', label: 'Tools', icon: Wrench, color: 'bg-slate-400' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-sm uppercase tracking-widest text-rose-400 font-medium">Skills</span>
          <h2 
            className="text-4xl md:text-5xl font-light text-gray-900 mt-4"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Technical expertise
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            const skillList = skills[category.key];
            
            return (
              <div
                key={category.key}
                className="group p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-lg border border-transparent hover:border-gray-200 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {category.label}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-white group-hover:bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}        </div>
      </div>
    </section>
  );
};

export default Skills;
