import { useState } from 'react';
import { AboutAcademicSection } from './components/AboutAcademicSection';
import { CareerExplorationSection } from './components/CareerExplorationSection';
import { ContactModal } from './components/ContactModal';
import { DevelopmentPlanSection } from './components/DevelopmentPlanSection';
import { Footer } from './components/Footer';
import { FutureProspectsSection } from './components/FutureProspectsSection';
import { Hero } from './components/Hero';
import { ReflectionSection } from './components/ReflectionSection';
import { SelectedCareerSection } from './components/SelectedCareerSection';
import { SupportingEvidenceSection } from './components/SupportingEvidenceSection';
import { TransferableSkillsSection } from './components/TransferableSkillsSection';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream text-obsidian">
      <Hero onOpenContact={() => setContactOpen(true)} />
      <main>
        <AboutAcademicSection />
        <CareerExplorationSection />
        <SelectedCareerSection />
        <FutureProspectsSection />
        <TransferableSkillsSection />
        <DevelopmentPlanSection />
        <ReflectionSection />
        <SupportingEvidenceSection />
      </main>
      <Footer onOpenContact={() => setContactOpen(true)} />
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
