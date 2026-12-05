import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InfrastructureStrip } from './components/InfrastructureStrip';
import { Capabilities } from './components/Capabilities';
import { IndustryWorkflows } from './components/IndustryWorkflows';
import { ArchitectureSecurity } from './components/ArchitectureSecurity';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { LeadReviewPage } from './components/LeadReviewPage';
import { GetStartedModal } from './components/GetStartedModal';
import { VoiceDemoModal } from './components/VoiceDemoModal';

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState('get-started');

  const currentPath = window.location.pathname;

  if (currentPath === '/lead-review') {
    return <LeadReviewPage />;
  }

  // Voice Demo Modal State
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoInitialPhone, setDemoInitialPhone] = useState('');
  const [demoInitialMode, setDemoInitialMode] = useState<'demo' | 'contact'>('demo');

  const handleOpenModal = (action: string, phone: string = '') => {
    if (action === 'demo-call' || action === 'test-voicebot' || action === 'voicebot-demo') {
      setDemoInitialPhone(phone);
      setDemoInitialMode('demo');
      setDemoModalOpen(true);
    } else if (action === 'connect-natvoice' || action === 'contact' || action === 'talk-sales' || action === 'book-demo') {
      setDemoInitialPhone(phone);
      setDemoInitialMode('contact');
      setDemoModalOpen(true);
    } else {
      setModalAction(action);
      setModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-brand-100 selection:text-brand-900 font-sans antialiased overflow-x-hidden w-full max-w-full">
      {/* Sticky Buyer-Focused Header */}
      <Navbar onOpenModal={handleOpenModal} />

      {/* Main 6-Section Enterprise Page */}
      <main className="w-full max-w-full overflow-x-hidden">
        {/* Section 1: Hero (Product Value & Interactive 4-Tab Explorer) */}
        <Hero onOpenModal={handleOpenModal} />

        {/* Section 2: Compatible With Your Existing Setup (Trust Bar) */}
        <InfrastructureStrip />

        {/* Section 3: Explore Our Product Suite (4 Clean Product Cards) */}
        <Capabilities onOpenModal={handleOpenModal} />

        {/* Section 4: Built for Your Industry (Interactive Solution Tabs) */}
        <IndustryWorkflows />

        {/* Section 5: Easy Onboarding, Privacy & Reliability (3-Column Trust Section) */}
        <ArchitectureSecurity />

        {/* Section 6: Clear Buying CTA */}
        <FinalCTA onOpenModal={handleOpenModal} />
      </main>

      {/* Structured 4-Column Enterprise Footer */}
      <Footer />

      {/* Interactive Modals */}
      <GetStartedModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        initialAction={modalAction}
      />

      <VoiceDemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialPhone={demoInitialPhone}
        initialMode={demoInitialMode}
      />
    </div>
  );
}

export default App;
