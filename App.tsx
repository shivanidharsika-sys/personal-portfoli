
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Hackathons from './components/Hackathons';
import Contact from './components/Contact';
import AIChat from './components/AIChat';
import { PERSONAL_INFO } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 relative">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Education />
        <Projects />
        <Hackathons />
        <Contact />
      </main>

      <footer className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center space-x-6 mb-8">
            <a href={PERSONAL_INFO.socials.github} className="text-slate-400 hover:text-blue-600 transition-colors">GitHub</a>
            <a href={PERSONAL_INFO.socials.linkedin} className="text-slate-400 hover:text-blue-600 transition-colors">LinkedIn</a>
            <a href={PERSONAL_INFO.socials.twitter} className="text-slate-400 hover:text-blue-600 transition-colors">Twitter</a>
          </div>
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved. Built with React & Gemini.
          </p>
        </div>
      </footer>

      {/* Floating AI Assistant */}
      <AIChat />
    </div>
  );
};

export default App;
