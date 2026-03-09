import { ThemeProvider } from '@/contexts/ThemeContext';
import { ScrollProvider } from '@/contexts/ScrollContext';
import { TerminalProvider } from '@/contexts/TerminalContext';
import AnimatedBackground from '@/components/backgrounds/AnimatedBackground';
import GravityParticles from '@/components/effects/GravityParticles';
import EyeFollowCursor from '@/components/effects/EyeFollowCursor';
import Navbar from '@/components/navigation/Navbar';
import SectionNav from '@/components/navigation/SectionNav';
import { ScrollProgressIndicator } from '@/components/scroll';
import { Terminal } from '@/components/terminal';
import ChatBot from '@/components/chatbot/ChatBot';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import ThemePlayground from '@/components/sections/ThemePlayground';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Certificates from '@/components/sections/Certificates';
import Hobbies from '@/components/sections/Hobbies';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

const Index = () => {
  return (
    <ThemeProvider>
      <ScrollProvider>
        <TerminalProvider>
          <div className="relative min-h-screen overflow-x-hidden">
            {/* Background layers */}
            <AnimatedBackground />
            <GravityParticles />
            
            {/* Fixed Eyes - always visible */}
            <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
              <EyeFollowCursor size={22} />
            </div>
            
            {/* Navigation */}
            <Navbar />
            <ScrollProgressIndicator />
            <SectionNav />
            
            {/* Terminal & ChatBot */}
            <Terminal />
            <ChatBot />
            
            {/* Main content */}
            <main>
              <Hero />
              <About />
              <ThemePlayground />
              <Skills />
              <Projects />
              <Experience />
              <Education />
              <Certificates />
              <Hobbies />
              <Contact />
            </main>
            <Footer />
          </div>
        </TerminalProvider>
      </ScrollProvider>
    </ThemeProvider>
  );
};

export default Index;
