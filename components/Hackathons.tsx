
import React from 'react';
import { HACKATHONS } from '../constants';

const Hackathons: React.FC = () => {
  return (
    <section id="hackathons" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Awards & Hackathons</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {HACKATHONS.map((hack) => (
            <div key={hack.id} className="p-8 rounded-2xl bg-blue-50 border border-blue-100">
              <div className="flex justify-between items-start mb-4">
                <span className="text-blue-600 font-bold">{hack.year}</span>
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{hack.name}</h3>
              <p className="text-blue-700 font-semibold mb-3">{hack.award}</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                {hack.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hackathons;
