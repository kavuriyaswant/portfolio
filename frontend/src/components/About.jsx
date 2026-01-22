import React from 'react';
import { personalInfo, education } from '../data/mock';
import { GraduationCap, Calendar } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-gradient-to-b from-sky-50/50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-sm uppercase tracking-widest text-rose-400 font-medium">About Me</span>
          <h2 
            className="text-4xl md:text-5xl font-light text-gray-900 mt-4"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Passionate about building
            <br />
            <span className="text-gray-400">intelligent solutions</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* About Text */}
          <div>
            <div className="prose prose-lg">
              {personalInfo.about.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-gray-600 leading-relaxed mb-6 text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xl font-medium text-gray-900 mb-8 flex items-center gap-3">
              <GraduationCap className="text-sky-400" size={24} />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="relative pl-8 pb-6 border-l-2 border-gray-200 last:pb-0"
                >
                  {/* Timeline Dot */}
                  <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 ${
                    edu.current 
                      ? 'bg-rose-400 border-rose-400' 
                      : 'bg-white border-gray-300'
                  }`} />
                  
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    {edu.current && (
                      <span className="inline-block px-3 py-1 bg-rose-50 text-rose-600 text-xs font-medium rounded-full mb-3">
                        Current
                      </span>
                    )}
                    <h4 className="text-lg font-medium text-gray-900 mb-1">
                      {edu.degree}
                    </h4>
                    <p className="text-gray-600 mb-2">{edu.institution}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar size={14} />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
