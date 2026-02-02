
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">About Me</h2>
          <div className="text-lg text-slate-600 leading-relaxed">
            <p>{PERSONAL_INFO.about}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
