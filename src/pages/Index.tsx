import { ThemeProvider } from '@/contexts/ThemeContext';
import { ScrollProvider } from '@/contexts/ScrollContext';
import { TerminalProvider } from '@/contexts/TerminalContext';
import AnimatedBackground from '@/components/backgrounds/AnimatedBackground';
import GravityParticles from '@/components/effects/GravityParticles';
import Navbar from '@/components/navigation/Navbar';
import { ScrollProgressIndicator } from '@/components/scroll';
import { Terminal } from '@/components/terminal';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import GalaxySection from '@/components/sections/GalaxySection';
import SkillTreeSection from '@/components/sections/SkillTreeSection';
import LivingMathSection from '@/components/sections/LivingMathSection';
import FinanceSection from '@/components/sections/FinanceSection';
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
            
            {/* Navigation */}
            <Navbar />
            <ScrollProgressIndicator />
            
            {/* Terminal (Phase 6) */}
            <Terminal />
            
            {/* Main content */}
            <main>
              <Hero />
              <About />
              <GalaxySection />
              <SkillTreeSection />
              <LivingMathSection />
              <FinanceSection />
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
