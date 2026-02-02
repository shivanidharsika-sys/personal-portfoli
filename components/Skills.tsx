
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  // Aggregate data for radar chart
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));
  const radarData = categories.map(cat => {
    const catSkills = SKILLS.filter(s => s.category === cat);
    const avgLevel = catSkills.reduce((sum, s) => sum + s.level, 0) / catSkills.length;
    return { subject: cat, A: avgLevel, fullMark: 100 };
  });

  return (
    <section id="skills" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Technical Skills</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Radar Chart Visual */}
          <div className="h-[400px] w-full flex items-center justify-center bg-slate-50 rounded-2xl p-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 14 }} />
                <Radar
                  name="Proficiency"
                  dataKey="A"
                  stroke="#2563eb"
                  fill="#3b82f6"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Progress Bars */}
          <div className="space-y-6">
            {SKILLS.slice(0, 6).map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-slate-700">{skill.name}</span>
                  <span className="text-slate-500">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
            <p className="text-sm text-slate-400 italic">...and more in Tools & Cloud infrastructure.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
