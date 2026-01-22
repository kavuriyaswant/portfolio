import React from 'react';
import { experience } from '../data/mock';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { Badge } from './ui/badge';

const Experience = () => {
  return (
    <section id="experience" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-sm uppercase tracking-widest text-rose-400 font-medium">Experience</span>
          <h2 
            className="text-4xl md:text-5xl font-light text-gray-900 mt-4"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Professional journey
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experience.map((exp, index) => (
            <div
              key={exp.id}
              className="group relative"
            >
              <div className={`p-8 rounded-2xl border transition-all duration-300 ${
                exp.current 
                  ? 'bg-gray-900 border-gray-800 text-white' 
                  : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-lg'
              }`}>
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className={`text-xl font-medium ${
                        exp.current ? 'text-white' : 'text-gray-900'
                      }`}>
                        {exp.title}
                      </h3>
                      {exp.current && (
                        <Badge className="bg-rose-400 hover:bg-rose-400 text-white border-0">
                          Current
                        </Badge>
                      )}
                    </div>
                    <div className={`flex items-center gap-2 ${
                      exp.current ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      <Building2 size={18} />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                  </div>
                  
                  <div className={`flex flex-wrap items-center gap-4 text-sm ${
                    exp.current ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                    <Badge variant={exp.current ? "secondary" : "outline"} className={exp.current ? 'bg-gray-700 text-gray-300 border-0' : ''}>
                      {exp.type}
                    </Badge>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.highlights.map((highlight, idx) => (
                    <li 
                      key={idx}
                      className={`flex items-start gap-3 ${
                        exp.current ? 'text-gray-300' : 'text-gray-600'
                      }`}
                    >
                      <span className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                        exp.current ? 'bg-rose-400' : 'bg-sky-400'
                      }`} />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
