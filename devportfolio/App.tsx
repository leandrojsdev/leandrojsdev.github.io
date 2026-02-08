import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { TechStack } from './components/TechStack';
import { OpenSource } from './components/OpenSource';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-black text-slate-300 font-sans selection:bg-brand-purple-matte selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Journey />
        <TechStack />
        <OpenSource />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;