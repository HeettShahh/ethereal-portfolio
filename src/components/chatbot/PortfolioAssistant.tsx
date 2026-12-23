import { lazy, Suspense, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { usePanel } from '@/contexts/PanelContext';

const ChatBot = lazy(() => import('./ChatBot'));

export default function PortfolioAssistant() {
  const [requested, setRequested] = useState(false);
  const { openPanel } = usePanel();
  const launcher = <button aria-label="Open portfolio assistant" onClick={() => { setRequested(true); openPanel('assistant'); }} className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-primary/20 bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><MessageCircle className="h-6 w-6" /></button>;
  return requested ? <Suspense fallback={launcher}><ChatBot /></Suspense> : launcher;
}