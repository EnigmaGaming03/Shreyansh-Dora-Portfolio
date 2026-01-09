import React from 'react';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import AchievementsSection from './components/AchievementsSection';
import ProjectsSection from './components/ProjectsSection';
import ProcessSection from './components/ProcessSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <div className="scroll-smooth">
      <HeroSection />
      <AboutSection />
      <AchievementsSection />
      <ProjectsSection />
      <ProcessSection />
      <SkillsSection />
      <ContactSection />
    </div>
  );
}
