import { ThemeProvider } from '@/contexts/ThemeContext';
import { TerminalProvider } from '@/contexts/TerminalContext';
import AnimatedBackground from '@/components/backgrounds/AnimatedBackground';
import Navbar from '@/components/navigation/Navbar';
import { Terminal } from '@/components/terminal';
import ChatBot from '@/components/chatbot/ChatBot';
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
          <ChatBot />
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
