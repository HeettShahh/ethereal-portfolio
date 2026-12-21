import { ThemeProvider } from '@/contexts/ThemeContext';
import { ScrollProvider } from '@/contexts/ScrollContext';
import { TerminalProvider } from '@/contexts/TerminalContext';
import AnimatedBackground from '@/components/backgrounds/AnimatedBackground';
import Navbar from '@/components/navigation/Navbar';
import { Terminal } from '@/components/terminal';
import ThemePlayground from '@/components/sections/ThemePlayground';
import Footer from '@/components/sections/Footer';

const Lab = () => (
  <ThemeProvider>
    <ScrollProvider>
      <TerminalProvider>
        <div className="relative min-h-screen overflow-x-hidden">
          <AnimatedBackground />
          <Navbar />
          <Terminal />
          <header className="relative z-10 pt-32 pb-8">
            <div className="container mx-auto max-w-5xl px-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent mb-3">Lab</p>
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-4">Interactive engineering demos</h1>
              <p className="max-w-2xl text-muted-foreground">
                Live simulations in mathematics, finance, and systems design. Change the theme to see a different set of demos.
              </p>
            </div>
          </header>
          <main id="main-content" tabIndex={-1}><ThemePlayground /></main>
          <Footer />
        </div>
      </TerminalProvider>
    </ScrollProvider>
  </ThemeProvider>
);

export default Lab;
