import React from 'react';
import Navbar from './components/Navigation/Navbar';
import Hero from './components/Hero/Hero';
import ProofEngineContainer from './components/ProofEngine/ProofEngineContainer';
import SystemAtlas from './components/SystemAtlas/SystemAtlas';
import CaseStudies from './components/CaseStudies/CaseStudies';
import ProjectIndex from './components/ProjectIndex/ProjectIndex';
import TechnicalIndex from './components/TechnicalIndex/TechnicalIndex';
import Timeline from './components/Timeline/Timeline';
import About from './components/About/About';
import Contact from './components/Contact/Contact';

export const App: React.FC = () => {
  return (
    <div className="proof-engine-app">
      {/* Fixed Architectural Header */}
      <Navbar />

      <main>
        {/* Cover / Hero Viewport */}
        <Hero />

        {/* 3D Proof Engine Scroll Narrative */}
        <ProofEngineContainer />

        {/* Interactive Feature: The System Atlas */}
        <SystemAtlas />

        {/* Featured Case Studies with Bespoke Visual Compositions */}
        <CaseStudies />

        {/* Complete Works Index & Search */}
        <ProjectIndex />

        {/* Technical Repertoire & Stack */}
        <TechnicalIndex />

        {/* Engineering Competitions & Hackathons */}
        <Timeline />

        {/* Academic Dossier & Identity */}
        <About />
      </main>

      {/* Footer & Direct Contact */}
      <Contact />
    </div>
  );
};

export default App;
