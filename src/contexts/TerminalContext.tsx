import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { useTheme, ThemeName, themeConfig } from './ThemeContext';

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
  'animate', 'secret', 'rickroll', 'weather', 'joke', 'motivate',
  'coffee', 'beer', 'ping', 'echo', 'time', 'hi', 'hello', 'bye',
  'why', 'when', 'how', 'what', 'who', 'where', 'love', 'hate',
  'party', 'dance', 'sing', 'sleep', 'wake', 'eat', 'money', 'work',
  'play', 'code', 'debug', 'deploy', 'rm', 'git', 'npm', 'vim', 'emacs',
];

const COMMAND_HELP: Record<string, string> = {
  help: 'Show available commands',
  about: 'Learn about me',
  skills: 'View my technical skills',
  projects: 'Browse my projects',
  experience: 'View work experience',
  contact: 'Get contact information',
  clear: 'Clear terminal history',
  theme: 'Change theme (theme <name>) - galaxy, tech, math, stock, glass, minimalist, professional',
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
  animate: 'Trigger special animations',
  secret: 'Discover hidden easter eggs 🥚',
  joke: 'Tell a programming joke',
  motivate: 'Get a motivational quote',
  coffee: 'Order a virtual coffee ☕',
  party: 'Start a party 🎉',
  ping: 'Check if system is alive',
  echo: 'Echo back your message',
  time: 'Show current time',
};

const SARCASTIC_RESPONSES = [
  "Oh wow, you really typed that. Impressive.",
  "I've seen better commands from a keyboard cat.",
  "Are you sure you know what you're doing? 🤔",
  "That's not a command, that's a cry for help.",
  "Even my grandma types better commands.",
  "Nice try, but I'm not impressed.",
  "I'd give that command a solid 2/10.",
  "Is this your first day using a computer?",
  "Command not found. Try 'help' if you're lost (which you clearly are).",
  "404: Command not found. Also, your sense of direction.",
];

const JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
  "A SQL query walks into a bar, approaches two tables and asks: 'May I join you?'",
  "There are only 10 types of people: those who understand binary and those who don't.",
  "Why did the developer go broke? Because he used up all his cache! 💸",
  "How many programmers does it take to change a light bulb? None, that's a hardware problem!",
  "Why do Java developers wear glasses? Because they can't C#! 👓",
  "A programmer's wife tells him: 'Go to the store and buy a loaf of bread. If they have eggs, buy a dozen.' He comes back with 12 loaves.",
  "What's a programmer's favorite hangout place? Foo Bar! 🍺",
  "Why did the Python developer wear glasses? He couldn't C!",
  "I told my computer I needed a break. Now it won't stop sending me Kit-Kat ads.",
];

const MOTIVATIONAL_QUOTES = [
  "🚀 'The only way to do great work is to love what you do.' - Steve Jobs",
  "💪 'It's not a bug, it's an undocumented feature!'",
  "🌟 'Every expert was once a beginner. Keep coding!'",
  "🔥 'The best error message is the one that never shows up.'",
  "✨ 'Code is poetry. Write something beautiful today.'",
  "🎯 'First, solve the problem. Then, write the code.'",
  "💡 'Simplicity is the soul of efficiency.'",
  "🏆 'There is no elevator to success. You have to take the stairs... and debug each step.'",
];

const SECRETS = [
  "🥚 You found a secret! Here's a virtual cookie: 🍪",
  "🔮 The matrix has you... or does it?",
  "🌌 In a galaxy far, far away... someone forgot to push to main.",
  "🎮 Konami code accepted! Just kidding, but nice try.",
  "🦄 You discovered the rare unicorn of Easter eggs!",
  "🎪 Welcome to the secret circus of code! 🤡",
  "🔐 Access granted to the secret developer vault... it's just more bugs.",
  "🌈 You found the pot of gold! It's actually just more JavaScript.",
];

const ANIMATIONS = [
  "confetti", "fireworks", "matrix", "particles", "wave", "shake", "glow", "pulse"
];

export function TerminalProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState<Command[]>([
    {
      input: '',
      output: `
╔═══════════════════════════════════════════════════════════╗
║  🖥️  Portfolio Terminal v2.0 - Now with more sass!        ║
║  Type 'help' for available commands                        ║
║  Press Ctrl+\` to toggle terminal                           ║
║                                                             ║
║  Try: theme galaxy, secret, joke, animate                   ║
╚═══════════════════════════════════════════════════════════╝
      `,
      timestamp: new Date(),
      type: 'system',
    },
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const commandHistory = useRef<string[]>([]);
  const historyIndex = useRef(-1);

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
      output: '🧹 Terminal cleared. Fresh start!',
      timestamp: new Date(),
      type: 'system',
    }]);
  }, []);

  const triggerAnimation = useCallback((type: string) => {
    // Dispatch custom event for animations
    window.dispatchEvent(new CustomEvent('terminal-animation', { detail: { type } }));
  }, []);

  const executeCommand = useCallback((command: string) => {
    const trimmedCommand = command.trim().toLowerCase();
    const [cmd, ...args] = trimmedCommand.split(' ');
    
    // Add to command history
    if (trimmedCommand) {
      commandHistory.current.push(trimmedCommand);
      historyIndex.current = commandHistory.current.length;
    }
    
    // Add command to history
    const addToHistory = (output: string | React.ReactNode, type: Command['type'] = 'output') => {
      setHistory(prev => [
        ...prev,
        { input: command, output: '', timestamp: new Date(), type: 'input' },
        { input: '', output, timestamp: new Date(), type },
      ]);
    };

    const getSarcasticResponse = () => 
      SARCASTIC_RESPONSES[Math.floor(Math.random() * SARCASTIC_RESPONSES.length)];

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
│  🌌 Currently exploring the depths of this portfolio...    │
│                                                            │
└────────────────────────────────────────────────────────────┘
          `,
          'success'
        );
        break;

      case 'theme': {
        const themeName = args[0] as ThemeName;
        if (themeName && themeConfig[themeName]) {
          setTheme(themeName);
          addToHistory(`🎨 Theme changed to ${themeConfig[themeName].name}! ${themeConfig[themeName].icon}`, 'success');
          triggerAnimation('theme-change');
        } else {
          const themes = Object.entries(themeConfig)
            .map(([key, val]) => `  ${val.icon} ${key.padEnd(12)} - ${val.description}`)
            .join('\n');
          addToHistory(`Available themes:\n${themes}\n\nUsage: theme <name>`, 'output');
        }
        break;
      }

      case 'animate': {
        const animType = args[0] || 'confetti';
        if (ANIMATIONS.includes(animType)) {
          triggerAnimation(animType);
          addToHistory(`✨ Animation triggered: ${animType}! Look around...`, 'success');
        } else {
          addToHistory(`Available animations: ${ANIMATIONS.join(', ')}`, 'output');
        }
        break;
      }

      case 'secret': {
        const secret = SECRETS[Math.floor(Math.random() * SECRETS.length)];
        addToHistory(secret, 'success');
        triggerAnimation('confetti');
        break;
      }

      case 'joke': {
        const joke = JOKES[Math.floor(Math.random() * JOKES.length)];
        addToHistory(joke, 'success');
        break;
      }

      case 'motivate': {
        const quote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
        addToHistory(quote, 'success');
        break;
      }

      case 'coffee':
        addToHistory(`
☕ Here's your virtual coffee:
   
    ( (
     ) )
   ........
   |      |]
   \\      /
    \`----'
    
   Ah, the fuel of developers!
        `, 'success');
        break;

      case 'beer':
        addToHistory(`
🍺 Here's your virtual beer:
   
    .~~~~.
    i====i_
    |cccc|_)
    |    |
    \`----'
    
   It's 5 o'clock somewhere!
        `, 'success');
        break;

      case 'party':
        addToHistory('🎉🎊🥳 PARTY TIME! 🪩✨🎈', 'success');
        triggerAnimation('confetti');
        break;

      case 'dance':
        addToHistory(`
🕺💃 Let's dance!
   
   ┌(・。・)┘♪  └(・。・)┐♪
   
   You can dance if you want to...
        `, 'success');
        break;

      case 'rickroll':
        addToHistory(`
🎵 Never gonna give you up...
🎵 Never gonna let you down...
🎵 Never gonna run around and desert you!

You just got Rickrolled! 🕺
        `, 'success');
        triggerAnimation('shake');
        break;

      case 'ping':
        addToHistory('🏓 pong! (1ms)', 'success');
        break;

      case 'echo':
        addToHistory(args.join(' ') || '...echo...echo...echo...', 'output');
        break;

      case 'time':
        addToHistory(`⏰ ${new Date().toLocaleTimeString()}`, 'output');
        break;

      case 'hi':
      case 'hello':
      {
        const greetings = [
          "👋 Hey there, fellow developer!",
          "🙌 Hello! Ready to explore?",
          "😊 Hi! Nice to see you here!",
          "🎉 Welcome! Make yourself at home!",
          "✨ Greetings, human! I mean... hello!",
        ];
        addToHistory(greetings[Math.floor(Math.random() * greetings.length)], 'success');
        break;
      }

      case 'bye':
        addToHistory('👋 Goodbye! Come back soon! (But you\'re still here...)', 'success');
        break;

      case 'love':
        addToHistory('💕 I love you too! Wait... that\'s weird. We just met.', 'success');
        break;

      case 'hate':
        addToHistory('💔 That hurts... I\'m just a terminal trying my best! 😢', 'error');
        break;

      case 'why':
        addToHistory('🤔 Because I said so. Also, why not?', 'output');
        break;

      case 'how':
        addToHistory('🔮 Magic. Pure magic. (And a lot of JavaScript)', 'output');
        break;

      case 'what':
        addToHistory('🤷 That\'s a great question. I wish I knew!', 'output');
        break;

      case 'who':
        addToHistory('👤 I am the terminal. The terminal is me. We are one.', 'output');
        break;

      case 'where':
        addToHistory('📍 You are here. Wherever "here" is in the digital void.', 'output');
        break;

      case 'when':
        addToHistory(`⏳ Now. The time is always now. (Specifically: ${new Date().toLocaleString()})`, 'output');
        break;

      case 'sleep':
        addToHistory('😴 Zzz... *snore* ... Wait, I can\'t sleep. I\'m a terminal!', 'output');
        break;

      case 'eat':
        addToHistory('🍕 *nom nom nom* Delicious bytes!', 'success');
        break;

      case 'money':
        addToHistory('💰 Money can\'t buy happiness, but it can buy GPUs for ML!', 'output');
        break;

      case 'work':
        addToHistory('💼 Work? In this economy? *laughs in freelancer*', 'output');
        break;

      case 'play':
        addToHistory('🎮 All work and no play makes for boring portfolios!', 'success');
        break;

      case 'code':
        addToHistory(`
💻 console.log("Hello, World!");
   
   // The sacred words that started it all...
   // Now get back to coding!
        `, 'success');
        break;

      case 'debug':
        addToHistory(`
🐛 Debugging mode activated...
   
   Found 0 bugs (lies)
   Found 42 "features"
   Found 1 you (the bug creator)
        `, 'success');
        break;

      case 'deploy':
        addToHistory(`
🚀 Deploying to production...
   
   ▓▓▓▓▓▓▓▓▓▓ 100%
   
   Done! (Just kidding, something always breaks)
        `, 'success');
        break;

      case 'rm':
        if (args[0] === '-rf' || args.includes('-rf')) {
          addToHistory('🚫 Nice try! I\'m not deleting anything. Especially not /', 'error');
        } else {
          addToHistory('🗑️ You can\'t delete things from here. This isn\'t bash!', 'error');
        }
        break;

      case 'git':
        if (args[0] === 'push') {
          addToHistory('git push --force? You monster! 😱', 'error');
        } else if (args[0] === 'commit') {
          addToHistory('✅ git commit -m "fixed stuff" (we\'ve all been there)', 'success');
        } else {
          addToHistory('🔀 This isn\'t git, but I appreciate the effort!', 'output');
        }
        break;

      case 'npm':
        addToHistory(`
📦 npm installing...
   
   added 847293 packages in 47m
   found 9999 vulnerabilities (983 moderate, 9016 high)
   
   Just another day in JavaScript land!
        `, 'output');
        break;

      case 'vim':
        addToHistory('🔒 You are now stuck in Vim forever. Good luck! (hint: :q!)', 'error');
        break;

      case 'emacs':
        addToHistory('⌨️ Emacs? Ah, I see you enjoy pressing ALL the keys.', 'output');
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
  certificates/
          `,
          'output'
        );
        break;

      case 'whoami':
        addToHistory('guest@portfolio:~$ You are a curious visitor! 👋 Welcome to my digital realm!', 'success');
        break;

      case 'date':
        addToHistory(`📅 ${new Date().toString()}`, 'output');
        break;

      case 'clear':
        clearHistory();
        break;

      case 'exit':
        addToHistory('👋 Closing terminal... See you in the shadows!', 'success');
        setTimeout(() => setIsOpen(false), 500);
        break;

      case 'matrix':
        addToHistory('🟢 Entering the Matrix... Wake up, Neo. The Matrix has you. Follow the white rabbit. 🐇', 'success');
        triggerAnimation('matrix');
        break;

      case 'hack':
        addToHistory(
          `
[██████████████████████] 100%
   
╔═══════════════════════════════════════╗
║  ACCESS GRANTED                        ║
║  Welcome, elite hacker. 🔓             ║
║                                        ║
║  Just kidding! This is a portfolio.    ║
║  But you're clearly a person of        ║
║  culture for trying. 😎                ║
╚═══════════════════════════════════════╝
          `,
          'success'
        );
        triggerAnimation('glow');
        break;

      case 'sudo': {
        const sudoResponses = [
          "🔐 Nice try! You need actual sudo privileges for that. 😏",
          "🛡️ Permission denied. Only coffee can give you root access here.",
          "⚠️ sudo: coffee not found. Admin powers require caffeine!",
          "🚫 This isn't Linux, but I appreciate your enthusiasm!",
        ];
        addToHistory(sudoResponses[Math.floor(Math.random() * sudoResponses.length)], 'error');
        break;
      }

      case 'neofetch':
        addToHistory(
          `
        .--.          guest@portfolio
       |o_o |         ────────────────────────
       |:_/ |         OS: Portfolio OS v2.0
      //   \\ \\        Host: Lovable Cloud ☁️
     (|     | )       Kernel: React 18.3.1
    /'\\_   _/\`\\       Uptime: Since you arrived
    \\___)=(___/       Packages: 50+ npm deps
                      Shell: Terminal.tsx
                      Theme: ${themeConfig[theme].name} ${themeConfig[theme].icon}
                      CPU: 100% (on animations)
                      Memory: Infinite (it's JS)
          `,
          'success'
        );
        break;

      case 'fortune': {
        const fortunes = [
          '"The only way to do great work is to love what you do." - Steve Jobs',
          '"Code is like humor. When you have to explain it, it\'s bad." - Cory House',
          '"First, solve the problem. Then, write the code." - John Johnson',
          '"Any fool can write code that a computer can understand." - Martin Fowler',
          '"The best error message is the one that never shows up." - Thomas Fuchs',
          '"Programming is thinking, not typing." - Casey Patton',
          '"Deleted code is debugged code." - Jeff Sickel',
          '"It works on my machine!" - Every Developer Ever',
        ];
        addToHistory(`🔮 ${fortunes[Math.floor(Math.random() * fortunes.length)]}`, 'output');
        break;
      }

      case 'cowsay': {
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
      }

      case 'goto': {
        const section = args[0];
        if (section) {
          const element = document.getElementById(section);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            addToHistory(`🚀 Navigating to ${section}... Whoooosh!`, 'success');
          } else {
            addToHistory(`❌ Section "${section}" not found. Try 'ls' to see available sections.`, 'error');
          }
        } else {
          addToHistory('Usage: goto <section-name>\nTry: goto projects, goto skills, goto contact', 'error');
        }
        break;
      }

      case 'cat': {
        const catSection = args[0];
        if (catSection === 'projects') {
          addToHistory('📁 Projects: E-Commerce Platform, Task Management App, AI Content Generator, Financial Dashboard', 'output');
        } else if (catSection === 'skills') {
          addToHistory('🛠️ Skills: React, TypeScript, Node.js, Python, PostgreSQL, AWS, Docker', 'output');
        } else if (catSection) {
          addToHistory(`📄 Reading ${catSection}... (Use 'goto ${catSection}' to navigate there!)`, 'output');
        } else {
          addToHistory('Usage: cat <section>', 'error');
        }
        break;
      }

      case 'credits':
        addToHistory(
          `
┌─ Credits ─────────────────────────────────────────────────┐
│                                                            │
│  🎨 Design & Development: Portfolio Owner                  │
│  🛠️  Built with: React, TypeScript, Tailwind, Framer       │
│  ☁️  Hosted on: Lovable Cloud                              │
│  🎭 Terminal: Powered by sass and caffeine                 │
│  ❤️  Made with love and lots of coffee                     │
│                                                            │
│  Special thanks to all the Stack Overflow heroes!          │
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

Or just scroll down to the contact section! 📬
          `,
          'success'
        );
        break;

      case 'weather': {
        const weathers = [
          "🌞 Sunny with a chance of commits!",
          "🌧️ Raining bugs... bring an umbrella!",
          "⛈️ Thunderstorm of deadlines approaching!",
          "🌈 Rainbow of successful deploys!",
          "❄️ Cold enough for hot cocoa and debugging!",
        ];
        addToHistory(weathers[Math.floor(Math.random() * weathers.length)], 'success');
        break;
      }

      default:
        if (trimmedCommand) {
          addToHistory(getSarcasticResponse(), 'error');
        }
    }

    setCurrentInput('');
  }, [clearHistory, theme, setTheme, triggerAnimation]);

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
