import { ThemeProvider } from '@/contexts/ThemeContext';
import { PanelProvider } from '@/contexts/PanelContext';
import { TerminalProvider } from '@/contexts/TerminalContext';
import AnimatedBackground from '@/components/backgrounds/AnimatedBackground';
import Navbar from '@/components/navigation/Navbar';
import { Terminal } from '@/components/terminal';
import ThemePlayground from '@/components/sections/ThemePlayground';
import Footer from '@/components/sections/Footer';
import PortfolioAssistant from '@/components/chatbot/PortfolioAssistant';

const Lab = () => (
  <ThemeProvider>
    <PanelProvider>
      <TerminalProvider>
        <div className="relative min-h-screen overflow-x-hidden">
          <AnimatedBackground />
          <Navbar />
          <Terminal />
          <PortfolioAssistant />
          <header className="relative z-10 pt-32 pb-8">
            <div className="container mx-auto max-w-5xl px-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent mb-3">Lab</p>
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-4">Engineering Lab</h1>
              <p className="max-w-2xl text-muted-foreground">
                Methods, measurements, and trade-offs. Explore a reproducible algorithm experiment and the thinking behind my scientific and systems work. Every palette offers the same workspace.
              </p>
            </div>
          </header>
          <main id="main-content" tabIndex={-1}><ThemePlayground /></main>
          <Footer />
        </div>
      </TerminalProvider>
    </PanelProvider>
  </ThemeProvider>
);

export default Lab;
