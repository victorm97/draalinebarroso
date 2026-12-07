import React from 'react';
import { useScrollHashNavigation, useScrollReveal } from '@/shared/hooks';
import { FloatingWhatsApp } from '@/shared/ui';
import { HeroSection } from './sections/HeroSection';
import { PracticeAreasSection } from './sections/PracticeAreasSection';
import { AboutSection } from './sections/AboutSection';
import { InstagramSection } from './sections/InstagramSection';
import { FaqSection } from './sections/FaqSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

export const LandingPage: React.FC = () => {
  useScrollReveal();
  useScrollHashNavigation();

  return (
    <>
      <main>
        <HeroSection />
        <PracticeAreasSection />
        <AboutSection />
        <InstagramSection />
        <FaqSection />
        <ContactSection />
      </main>
      <FooterSection />
      <FloatingWhatsApp />
    </>
  );
};
