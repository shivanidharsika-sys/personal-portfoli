
import React from 'react';
import { EDUCATION } from '../constants';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Education</h2>
        <div className="max-w-3xl mx-auto">
          {EDUCATION.map((edu, idx) => (
            <div key={edu.id} className="relative pl-8 pb-12 last:pb-0">
              {/* Timeline line */}
              {idx !== EDUCATION.length - 1 && (
                <div className="absolute left-[11px] top-6 bottom-0 w-[2px] bg-blue-100"></div>
              )}
              {/* Timeline circle */}
              <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-blue-600 border-4 border-blue-100"></div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3 inline-block">
                  {edu.period}
                </span>
                <h3 className="text-xl font-bold text-slate-900">{edu.institution}</h3>
                <p className="text-slate-700 font-medium mb-2">{edu.degree}</p>
                <p className="text-slate-500">{edu.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
