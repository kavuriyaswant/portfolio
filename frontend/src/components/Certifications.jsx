import React from 'react';
import { certifications } from '../data/mock';
import { Award, ExternalLink } from 'lucide-react';

const issuerColors = {
  microsoft: 'bg-blue-500',
  aws: 'bg-orange-500',
  google: 'bg-green-500',
  ibm: 'bg-blue-700',
};

const Certifications = () => {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-white to-sky-50/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-sm uppercase tracking-widest text-rose-400 font-medium">Certifications</span>
          <h2 
            className="text-4xl md:text-5xl font-light text-gray-900 mt-4"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Professional credentials
          </h2>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="group bg-white p-6 rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${issuerColors[cert.icon]} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <Award className="text-white" size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-medium text-gray-900 mb-1 leading-tight">
                    {cert.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-2">{cert.issuer}</p>
                  <p className="text-xs text-gray-400">
                    Valid: {cert.validity}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
