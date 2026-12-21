import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useEffect, KeyboardEvent } from 'react';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { useTerminal } from '@/contexts/TerminalContext';
import { cn } from '@/lib/utils';

export default function Terminal() {
  const {
    isOpen,
    history,
    currentInput,
    suggestions,
    toggleTerminal,
    setCurrentInput,
    executeCommand,
  } = useTerminal();

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Focus input when terminal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Scroll to bottom on new output
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(currentInput);
    } else if (e.key === 'Tab' && suggestions.length > 0) {
      e.preventDefault();
      setCurrentInput(suggestions[0]);
    } else if (e.key === 'Escape') {
      toggleTerminal();
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'error': return 'text-destructive';
      case 'success': return 'text-accent';
      case 'system': return 'text-muted-foreground';
      case 'input': return 'text-primary';
      default: return 'text-foreground';
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        aria-label={isOpen ? "Close terminal" : "Open terminal"}
        aria-expanded={isOpen}
        onClick={toggleTerminal}
        className={cn(
          'fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full',
          'bg-secondary border border-accent/40',
          'flex items-center justify-center shadow-lg',
          'hover:border-accent transition-colors'
        )}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <TerminalIcon className="w-6 h-6 text-accent" />
      </motion.button>

      {/* Terminal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="region" aria-label="Portfolio terminal"
            className="fixed inset-4 md:inset-auto md:bottom-24 md:right-6 md:w-[600px] md:h-[400px] z-50"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <div className="w-full h-full rounded-lg overflow-hidden shadow-2xl border border-border flex flex-col bg-card">
              {/* Title Bar */}
              <div className="flex items-center justify-between px-4 py-2 bg-secondary border-b border-border">
                <div className="flex items-center gap-2">
                  <TerminalIcon className="w-4 h-4 text-accent" />
                  <span className="text-sm font-mono text-muted-foreground">guest@portfolio:~</span>
                </div>
                <button onClick={toggleTerminal} aria-label="Close terminal window" className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"><X className="h-4 w-4" /></button>
              </div>

              {/* Terminal Content */}
              <div
                ref={scrollRef}
                className="flex-1 overflow-auto p-4 font-mono text-sm"
              >
                {history.map((cmd, index) => (
                  <div key={index} className={cn('mb-1', getTypeColor(cmd.type))}>
                    {cmd.type === 'input' && (
                      <span>
                        <span className="text-accent">➜</span>
                        <span className="text-muted-foreground"> ~ </span>
                        {cmd.input}
                      </span>
                    )}
                    {cmd.type !== 'input' && (
                      <pre className="whitespace-pre-wrap">{cmd.output}</pre>
                    )}
                  </div>
                ))}

                {/* Input Line */}
                <div className="flex items-center">
                  <span className="text-accent">➜</span>
                  <span className="text-muted-foreground mx-1">~</span>
                  <input
                    aria-label="Terminal command"
                    ref={inputRef}
                    type="text"
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent outline-none text-foreground caret-accent"
                    spellCheck={false}
                    autoComplete="off"
                  />
                </div>

                {/* Suggestions */}
                {suggestions.length > 0 && (
                  <div className="mt-2 flex gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => {
                          setCurrentInput(suggestion);
                          inputRef.current?.focus();
                        }}
                        className="px-2 py-0.5 rounded bg-muted text-muted-foreground text-xs hover:bg-secondary hover:text-foreground"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Status Bar */}
              <div className="px-4 py-1 bg-secondary border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <span>Press Tab for autocomplete • Esc to close</span>
                <span>Ctrl+` to toggle</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
