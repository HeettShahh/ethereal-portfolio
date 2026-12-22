import { ThemeProvider } from '@/contexts/ThemeContext';
import { TerminalProvider } from '@/contexts/TerminalContext';
import AnimatedBackground from '@/components/backgrounds/AnimatedBackground';
import Navbar from '@/components/navigation/Navbar';
import { Terminal } from '@/components/terminal';
import { lazy, Suspense, useState } from 'react';
import { MessageCircle } from 'lucide-react';
const ChatBot = lazy(() => import('@/components/chatbot/ChatBot'));

function PortfolioAssistant() {
  const [requested, setRequested] = useState(false);
  const launcher = <button aria-label="Open portfolio assistant" onClick={() => setRequested(true)} className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-primary/20 bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><MessageCircle className="h-6 w-6" /></button>;
  return requested ? <Suspense fallback={launcher}><ChatBot initiallyOpen /></Suspense> : launcher;
}
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import { ProHero, ProAbout, ProExperience, ProProjects, ProSkills, ProEducation } from '@/components/pro/ProSections';

const Index = () => (
  <ThemeProvider>
      <TerminalProvider>
        <div className="relative min-h-screen overflow-x-hidden">
          {/* Theme background, softened so content reads clearly */}
          <div className="pointer-events-none fixed inset-0">
            <AnimatedBackground />
          </div>
          <Navbar />
          <Terminal />
          <PortfolioAssistant />
          <main id="main-content" tabIndex={-1}>
            <ProHero />
            <ProAbout />
            <ProExperience />
            <ProProjects />
            <ProSkills />
            <ProEducation />
            <Contact />
          </main>
          <Footer />
        </div>
      </TerminalProvider>
  </ThemeProvider>
);

export default Index;
