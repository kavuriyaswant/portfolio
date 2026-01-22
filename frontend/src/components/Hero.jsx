import React from 'react';
import { personalInfo } from '../data/mock';
import { ArrowDown, MapPin, Briefcase } from 'lucide-react';
import { Button } from './ui/button';

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-sky-50">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #000 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Pastel Gradient Blobs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-lavender-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20" style={{ backgroundColor: '#E6E6FA' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-32 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 lg:flex-none lg:w-1/2">
            {/* Main Headline */}
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-tight tracking-tight mb-6 whitespace-nowrap"
              style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
            >
              {personalInfo.name}
            </h1>

            {/* Title */}
            <p className="text-xl md:text-2xl text-gray-500 font-light mb-4">
              {personalInfo.title}
            </p>

            {/* Tagline */}
            <p className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mb-8">
              {personalInfo.tagline}
            </p>

            {/* Info Pills */}
            <div className="flex flex-wrap gap-4 mb-12">
              <div className="flex items-center gap-2 text-gray-500">
                <MapPin size={18} className="text-rose-400" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Briefcase size={18} className="text-sky-400" />
                <span>Master's in Computer Science</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 rounded-full text-base font-medium transition-all hover:scale-105"
              >
                View My Work
              </Button>
              <Button
                variant="outline"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-6 rounded-full text-base font-medium transition-all"
              >
                Contact Me
              </Button>
            </div>
          </div>

          {/* Right - Profile Photo (Centered) */}
          <div className="flex-1 flex justify-center items-center">
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute -inset-4 rounded-full border-2 border-rose-200 opacity-50" />
              <div className="absolute -inset-8 rounded-full border border-sky-200 opacity-30" />
              
              {/* Profile Image */}
              <div className="w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden shadow-2xl ring-4 ring-white">
                <img 
                  src="https://customer-assets.emergentagent.com/job_student-portfolio-45/artifacts/0k8rvq95_IMG_0347.PNG"
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown size={20} className="animate-bounce" />
      </button>
    </section>
  );
};

export default Hero;
