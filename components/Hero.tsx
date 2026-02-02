
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-blue-600 font-semibold mb-4 text-lg">Hello,</h2>
            <h1 className="text-6xl lg:text-8xl font-bold text-slate-900 mb-6 leading-tight">
              {PERSONAL_INFO.title}
            </h1>
            {PERSONAL_INFO.tagline && (
              <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                {PERSONAL_INFO.tagline}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#projects"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                View Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3 bg-white text-blue-600 border border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="w-64 h-64 lg:w-96 lg:h-96 rounded-full overflow-hidden border-8 border-white shadow-2xl mx-auto">
              <img
                src="https://picsum.photos/seed/alex/800/800"
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Abstract blobs */}
            <div className="absolute -z-10 top-0 -right-4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute -z-10 bottom-0 -left-4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
