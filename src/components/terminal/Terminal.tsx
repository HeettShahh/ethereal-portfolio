import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useEffect, KeyboardEvent } from 'react';
import { Terminal as TerminalIcon, X, Minus, Maximize2 } from 'lucide-react';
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
      case 'error': return 'text-red-400';
      case 'success': return 'text-emerald-400';
      case 'system': return 'text-cyan-400';
      case 'input': return 'text-amber-400';
      default: return 'text-foreground';
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={toggleTerminal}
        className={cn(
          'fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full',
          'bg-slate-900 border border-emerald-500/50',
          'flex items-center justify-center shadow-lg',
          'hover:border-emerald-400 transition-colors'
        )}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <TerminalIcon className="w-6 h-6 text-emerald-400" />
        {/* Ping indicator */}
        <motion.span
          className="absolute top-0 right-0 w-3 h-3 bg-emerald-500 rounded-full"
          animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.button>

      {/* Terminal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-4 md:inset-auto md:bottom-24 md:right-6 md:w-[600px] md:h-[400px] z-50"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <div className="w-full h-full rounded-lg overflow-hidden shadow-2xl border border-slate-700 flex flex-col bg-slate-950">
              {/* Title Bar */}
              <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-700">
                <div className="flex items-center gap-2">
                  <TerminalIcon className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-mono text-slate-400">guest@portfolio:~</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400" />
                  <button className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400" />
                  <button
                    onClick={toggleTerminal}
                    className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400"
                  />
                </div>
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
                        <span className="text-emerald-400">➜</span>
                        <span className="text-cyan-400"> ~ </span>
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
                  <span className="text-emerald-400">➜</span>
                  <span className="text-cyan-400 mx-1">~</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent outline-none text-foreground caret-emerald-400"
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
                        className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-xs hover:bg-slate-700 hover:text-slate-300"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Status Bar */}
              <div className="px-4 py-1 bg-slate-900 border-t border-slate-700 flex items-center justify-between text-xs text-slate-500">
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
