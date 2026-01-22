import React from 'react';
import { leadership } from '../data/mock';
import { Users, Trophy, Calendar, Heart } from 'lucide-react';

const roleIcons = {
  'Secretary': Users,
  'Coordinator': Trophy,
  'Event Coordinator': Calendar,
  'Volunteer': Heart,
};

const Leadership = () => {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-sm uppercase tracking-widest text-rose-400 font-medium">Leadership</span>
          <h2 
            className="text-4xl md:text-5xl font-light text-gray-900 mt-4"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Beyond the code
          </h2>
        </div>

        {/* Leadership Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {leadership.map((item) => {
            const Icon = roleIcons[item.role] || Users;
            
            return (
              <div
                key={item.id}
                className="group flex items-start gap-5 p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-lg border border-transparent hover:border-gray-200 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-rose-400 transition-colors">
                  <Icon className="text-white" size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-medium text-gray-900">
                      {item.role}
                    </h3>
                  </div>
                  <p className="text-sky-500 font-medium mb-2">{item.organization}</p>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
