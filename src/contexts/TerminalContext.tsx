import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

interface Command {
  input: string;
  output: string | React.ReactNode;
  timestamp: Date;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
}

interface TerminalContextType {
  isOpen: boolean;
  history: Command[];
  currentInput: string;
  suggestions: string[];
  toggleTerminal: () => void;
  setCurrentInput: (input: string) => void;
  executeCommand: (command: string) => void;
  clearHistory: () => void;
}

const TerminalContext = createContext<TerminalContextType | undefined>(undefined);

const AVAILABLE_COMMANDS = [
  'help', 'about', 'skills', 'projects', 'experience', 'contact',
  'clear', 'theme', 'goto', 'whoami', 'ls', 'cat', 'date', 'matrix',
  'neofetch', 'cowsay', 'fortune', 'exit', 'sudo', 'hack', 'credits',
];

const COMMAND_HELP: Record<string, string> = {
  help: 'Show available commands',
  about: 'Learn about me',
  skills: 'View my technical skills',
  projects: 'Browse my projects',
  experience: 'View work experience',
  contact: 'Get contact information',
  clear: 'Clear terminal history',
  theme: 'Change visual theme (galaxy/tech/minimal)',
  goto: 'Navigate to section (goto <section>)',
  whoami: 'Display current user info',
  ls: 'List available sections',
  cat: 'Read section content (cat <section>)',
  date: 'Show current date/time',
  matrix: 'Enter the matrix',
  neofetch: 'System information',
  cowsay: 'Make a cow say something',
  fortune: 'Get a random fortune',
  exit: 'Close terminal',
  sudo: 'Execute with privileges',
  hack: 'Initiate hacking sequence',
  credits: 'View portfolio credits',
};

export function TerminalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState<Command[]>([
    {
      input: '',
      output: `
╔═══════════════════════════════════════════════════════════╗
║  Welcome to Portfolio Terminal v1.0                        ║
║  Type 'help' for available commands                        ║
║  Press Ctrl+\` to toggle terminal                           ║
╚═══════════════════════════════════════════════════════════╝
      `,
      timestamp: new Date(),
      type: 'system',
    },
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  // Update suggestions based on input
  useEffect(() => {
    if (currentInput) {
      const matches = AVAILABLE_COMMANDS.filter(cmd => 
        cmd.startsWith(currentInput.toLowerCase())
      );
      setSuggestions(matches.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [currentInput]);

  // Keyboard shortcut to toggle terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTerminal = useCallback(() => setIsOpen(prev => !prev), []);
  
  const clearHistory = useCallback(() => {
    setHistory([{
      input: '',
      output: 'Terminal cleared.',
      timestamp: new Date(),
      type: 'system',
    }]);
  }, []);

  const executeCommand = useCallback((command: string) => {
    const trimmedCommand = command.trim().toLowerCase();
    const [cmd, ...args] = trimmedCommand.split(' ');
    
    // Add command to history
    const addToHistory = (output: string | React.ReactNode, type: Command['type'] = 'output') => {
      setHistory(prev => [
        ...prev,
        { input: command, output: '', timestamp: new Date(), type: 'input' },
        { input: '', output, timestamp: new Date(), type },
      ]);
    };

    switch (cmd) {
      case 'help':
        addToHistory(
          Object.entries(COMMAND_HELP)
            .map(([k, v]) => `  ${k.padEnd(12)} - ${v}`)
            .join('\n'),
          'output'
        );
        break;

      case 'about':
        addToHistory(
          `
┌─ About Me ────────────────────────────────────────────────┐
│                                                            │
│  🚀 Full-Stack Developer with 5+ years of experience       │
│  📍 Based in San Francisco, CA                             │
│  💼 Specializing in React, TypeScript, and Node.js         │
│  🎯 Passionate about clean code and beautiful design       │
│                                                            │
└────────────────────────────────────────────────────────────┘
          `,
          'success'
        );
        break;

      case 'skills':
        addToHistory(
          `
┌─ Technical Skills ────────────────────────────────────────┐
│                                                            │
│  Frontend:  React ████████████ 95%                         │
│            TypeScript ██████████ 90%                       │
│            Next.js ████████ 88%                            │
│                                                            │
│  Backend:   Node.js ████████ 85%                           │
│            Python ███████ 78%                              │
│            PostgreSQL ███████ 80%                          │
│                                                            │
│  DevOps:    Docker ██████ 70%                              │
│            AWS ██████ 72%                                  │
│                                                            │
└────────────────────────────────────────────────────────────┘
          `,
          'success'
        );
        break;

      case 'ls':
        addToHistory(
          `
📁 Sections available:
  hero/        about/       skills/      projects/
  experience/  education/   hobbies/     contact/
  galaxy/      skill-tree/  finance/     math/
          `,
          'output'
        );
        break;

      case 'whoami':
        addToHistory('guest@portfolio:~$ You are a curious visitor! 👋', 'success');
        break;

      case 'date':
        addToHistory(new Date().toString(), 'output');
        break;

      case 'clear':
        clearHistory();
        break;

      case 'exit':
        setIsOpen(false);
        break;

      case 'matrix':
        addToHistory('🟢 Entering the Matrix... Wake up, Neo.', 'success');
        break;

      case 'hack':
        addToHistory(
          `
[█████████████████████] 100%
ACCESS GRANTED
Welcome, elite hacker. 🔓
Just kidding, this is a portfolio website.
          `,
          'success'
        );
        break;

      case 'sudo':
        addToHistory('Nice try! You need actual sudo privileges for that. 😏', 'error');
        break;

      case 'neofetch':
        addToHistory(
          `
        .--.          guest@portfolio
       |o_o |         ────────────────
       |:_/ |         OS: Portfolio OS v1.0
      //   \\ \\        Host: Lovable Cloud
     (|     | )       Kernel: React 18.3.1
    /'\\_   _/\`\\       Uptime: Since you arrived
    \\___)=(___/       Packages: 50+ npm dependencies
                      Shell: Terminal.tsx
                      Theme: Galaxy Dark
          `,
          'success'
        );
        break;

      case 'fortune':
        const fortunes = [
          '"The only way to do great work is to love what you do." - Steve Jobs',
          '"Code is like humor. When you have to explain it, it\'s bad." - Cory House',
          '"First, solve the problem. Then, write the code." - John Johnson',
          '"Any fool can write code that a computer can understand." - Martin Fowler',
          '"The best error message is the one that never shows up." - Thomas Fuchs',
        ];
        addToHistory(`🔮 ${fortunes[Math.floor(Math.random() * fortunes.length)]}`, 'output');
        break;

      case 'cowsay':
        const message = args.join(' ') || 'Moo!';
        addToHistory(
          `
  ${'_'.repeat(message.length + 2)}
< ${message} >
  ${'-'.repeat(message.length + 2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
          `,
          'output'
        );
        break;

      case 'goto':
        const section = args[0];
        if (section) {
          const element = document.getElementById(section);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            addToHistory(`Navigating to ${section}...`, 'success');
          } else {
            addToHistory(`Section "${section}" not found. Try 'ls' to see available sections.`, 'error');
          }
        } else {
          addToHistory('Usage: goto <section-name>', 'error');
        }
        break;

      case 'credits':
        addToHistory(
          `
┌─ Credits ─────────────────────────────────────────────────┐
│                                                            │
│  🎨 Design & Development: Portfolio Owner                  │
│  🛠️  Built with: React, TypeScript, Tailwind, Framer       │
│  ☁️  Hosted on: Lovable Cloud                              │
│  ❤️  Made with love and lots of coffee                     │
│                                                            │
└────────────────────────────────────────────────────────────┘
          `,
          'success'
        );
        break;

      case 'contact':
        addToHistory(
          `
📧 Email: hello@example.com
🐙 GitHub: github.com/username
💼 LinkedIn: linkedin.com/in/username
🐦 Twitter: @username
          `,
          'success'
        );
        break;

      default:
        if (trimmedCommand) {
          addToHistory(
            `Command not found: ${cmd}. Type 'help' for available commands.`,
            'error'
          );
        }
    }

    setCurrentInput('');
  }, [clearHistory]);

  return (
    <TerminalContext.Provider value={{
      isOpen,
      history,
      currentInput,
      suggestions,
      toggleTerminal,
      setCurrentInput,
      executeCommand,
      clearHistory,
    }}>
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminal() {
  const context = useContext(TerminalContext);
  if (!context) {
    throw new Error('useTerminal must be used within TerminalProvider');
  }
  return context;
}
