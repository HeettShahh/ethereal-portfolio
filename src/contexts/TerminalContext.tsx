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
  'education', 'gpa', 'resume', 'linkedin', 'github', 'languages',
  'certifications', 'hobbies', 'awards',
];

const COMMAND_HELP: Record<string, string> = {
  help: 'Show available commands',
  about: 'Learn about Heet Shah',
  skills: 'View technical skills',
  projects: 'Browse projects',
  experience: 'View work experience',
  education: 'View education details',
  contact: 'Get contact information',
  clear: 'Clear terminal history',
  theme: 'Change theme (theme <name>)',
  goto: 'Navigate to section (goto <section>)',
  whoami: 'Display info about the visitor',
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
  gpa: 'View GPA and academic standing',
  resume: 'Download resume link',
  linkedin: 'Open LinkedIn profile',
  github: 'Open GitHub profile',
  languages: 'Languages I speak',
  certifications: 'View certifications',
  awards: 'View honors and awards',
  hobbies: 'View hobbies and interests',
  party: 'Start a party 🎉',
  ping: 'Check if system is alive',
  echo: 'Echo back your message',
  time: 'Show current time',
};

const SARCASTIC_RESPONSES = [
  "Oh wow, you really typed that. Impressive.",
  "I've seen better commands from a keyboard cat.",
  "That's not a command. Type 'help' if you're lost.",
  "Even my pet turtle types better commands.",
  "Nice try, but I'm not impressed.",
  "I'd give that command a solid 2/10.",
  "Command not found. Try 'help' — you clearly need it.",
  "404: Command not found. Also, your sense of direction.",
];

const JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
  "A SQL query walks into a bar, approaches two tables and asks: 'May I join you?'",
  "There are only 10 types of people: those who understand binary and those who don't.",
  "Why did the developer go broke? Because he used up all his cache! 💸",
  "How many programmers does it take to change a light bulb? None, that's a hardware problem!",
  "Why do Java developers wear glasses? Because they can't C#! 👓",
  "What's a programmer's favorite hangout place? Foo Bar! 🍺",
  "Why did the Python developer wear glasses? He couldn't C!",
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
  "🥚 You found a secret! Heet once debugged for 6 hours only to find a missing semicolon.",
  "🔮 The matrix has you... or does it?",
  "🌌 In a galaxy far, far away... someone forgot to push to main.",
  "🎮 Konami code accepted! Just kidding, but nice try.",
  "🦄 You discovered the rare unicorn of Easter eggs!",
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
║  🖥️  Heet Shah's Portfolio Terminal v2.0                   ║
║  Type 'help' for available commands                        ║
║  Press Ctrl+\` to toggle terminal                           ║
║                                                             ║
║  Try: about, skills, theme galaxy, secret, joke             ║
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

  useEffect(() => {
    if (currentInput) {
      const matches = AVAILABLE_COMMANDS.filter(cmd => cmd.startsWith(currentInput.toLowerCase()));
      setSuggestions(matches.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [currentInput]);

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
    setHistory([{ input: '', output: '🧹 Terminal cleared. Fresh start!', timestamp: new Date(), type: 'system' }]);
  }, []);

  const triggerAnimation = useCallback((type: string) => {
    window.dispatchEvent(new CustomEvent('terminal-animation', { detail: { type } }));
  }, []);

  const executeCommand = useCallback((command: string) => {
    const trimmedCommand = command.trim().toLowerCase();
    const [cmd, ...args] = trimmedCommand.split(' ');
    
    if (trimmedCommand) {
      commandHistory.current.push(trimmedCommand);
      historyIndex.current = commandHistory.current.length;
    }
    
    const addToHistory = (output: string | React.ReactNode, type: Command['type'] = 'output') => {
      setHistory(prev => [
        ...prev,
        { input: command, output: '', timestamp: new Date(), type: 'input' },
        { input: '', output, timestamp: new Date(), type },
      ]);
    };

    const getSarcasticResponse = () => SARCASTIC_RESPONSES[Math.floor(Math.random() * SARCASTIC_RESPONSES.length)];

    switch (cmd) {
      case 'help':
        addToHistory(
          Object.entries(COMMAND_HELP).map(([k, v]) => `  ${k.padEnd(16)} - ${v}`).join('\n'),
          'output'
        );
        break;

      case 'about':
        addToHistory(`
┌─ About Heet Shah ─────────────────────────────────────────┐
│                                                            │
│  🎓 Dual BS in Applied Math & BA in Computer Science       │
│  📍 University of Alabama at Birmingham                    │
│  💼 Minor in Finance | GPA: 3.46                           │
│  🏆 3x Dean's List | UAB International Scholar             │
│  🧠 Full stack + data: React, Node, FastAPI, MongoDB       │
│  🎯 Software Engineer & Quant-minded Builder               │
│                                                            │
│  Currently: Jr Full Stack Engineer @ Y Stem and Chess      │
│             Data Analytics & Research Intern @ ISS         │
│             SASS Math Tutor + Dean's Office Assistant      │
│                                                            │
└────────────────────────────────────────────────────────────┘
        `, 'success');
        break;

      case 'skills':
        addToHistory(`
┌─ Technical Skills ────────────────────────────────────────┐
│                                                            │
│  Languages:  Python ██████████ 90%                         │
│             TypeScript █████████ 88%                       │
│             C++ ████████ 85%  |  SQL ████████ 85%          │
│             C ████████ 80%  |  Swift ███████ 74%           │
│                                                            │
│  Frontend:  React 18 ██████████ 90%                        │
│            Tailwind + shadcn █████████ 88%                 │
│            Framer Motion ████████ 82%                      │
│                                                            │
│  Backend:   Node/Express █████████ 88%                     │
│            FastAPI ████████ 84%                            │
│            Socket.io █████████ 85%                         │
│            Microservices (DDD) ████████ 82%                │
│                                                            │
│  Data:      PostgreSQL 85% | MongoDB 84% | Firestore 86%   │
│  Cloud:     Firebase 88% | Docker 78% | AWS 72% | CI/CD    │
│  ML/CV:     YOLOv8 85% | OpenCV 80% | PyTorch 74%          │
│  Analytics: Tableau 86% | GA4 85% | A/B Testing 84%        │
│  Math:      Calc I-III 95% | Linear Algebra 92% | Stats    │
│                                                            │
└────────────────────────────────────────────────────────────┘
        `, 'success');
        break;

      case 'projects':
        addToHistory(`
📁 Featured Projects:

  1. 🚦 Anthem AI — Drone-Based Traffic Monitoring
     → YOLOv8 + OpenCV detection, FastAPI backend, live dashboard

  2. 📦 Portal — Full-Stack Logistics Marketplace
     → Socket.io matching engine, Firebase infra, React 18 + TS

  3. 💬 Chat-Native Local Logistics Platform
     → iMessage-first ordering & dispatch venture (in development)

  4. 🔢 C++ Tensor & Matrix Library (Quant Simulation)
     → Templates, STL, OHLC tensors, exception safety

  5. 📱 Best B4 — iOS Expiry Tracker (Swift)
     → Core Data, notifications, receipt scanning

  6. 🎮 Sokoban Game in C  |  🤖 Student Info AI
     → Systems programming + AI-assisted academic assistant

  7. 🌐 Networking, Probability & Academic C++ OOP repos
     → Coursework engineering portfolio on GitHub

Type 'goto projects' to see them in the portfolio!
        `, 'output');
        break;

      case 'experience':
        addToHistory(`
💼 Work Experience:

  ♟️ Junior Full Stack Engineer — Y Stem and Chess (May 2026 – Present)
     Cut page load 30%, DDD microservices, Socket.io realtime, 90%+ tests

  📊 Data Analytics & Research Intern — ISS (May 2026 – Present)
     190+ countries, 50k+ users, GA4 + SQL ETL, Tableau/Looker dashboards

  🏫 SASS Math Tutor — UAB (Aug 2025 – Present)
     Tutoring Division I athletes in Calculus I/II & Algebra (CRLA certified)

  🏢 Student Assistant — Dean's Office, UAB (Apr 2025 – Present)
     Administrative support, Excel analysis, 20+ daily appointments

  📱 Campus Ambassador — Fizz (Feb 2024)
     Promoted app to 150+ students

  ⚽ Teacher Assistant — H.B.K Sports Academy, India (2021–2022)
     Assisted 3+ weekly sessions for 30+ students per class
        `, 'success');
        break;


      case 'education':
        addToHistory(`
🎓 Education — University of Alabama at Birmingham

  📐 BS Applied Mathematics (2025 – 2027)
     Calc I-III, Linear Algebra, Diff Eq, Optimization

  💻 BA Computer Science (2023 – 2027)
     Python, C++, Java, Swift, DSA, iOS Development

  💰 Minor in Finance (2025 – 2027)
     Portfolio Theory, Risk Management, Markets

  📊 GPA: 3.46 | 3x Dean's List
        `, 'success');
        break;

      case 'gpa':
        addToHistory(`📊 Current GPA: 3.46 / 4.0\n🏆 Dean's List: Fall 2023, Spring 2025, Fall 2025`, 'success');
        break;

      case 'resume':
        addToHistory(`📄 Resume: Available in the portfolio. Scroll to the Contact section or ask the AI chatbot!`, 'success');
        break;

      case 'linkedin':
        addToHistory(`💼 LinkedIn: linkedin.com/in/heetshahh\n🔗 Opening...`, 'success');
        window.open('https://www.linkedin.com/in/heetshahh/', '_blank');
        break;

      case 'github':
        addToHistory(`🐙 GitHub: github.com/HeettShahh\n🔗 Opening...`, 'success');
        window.open('https://github.com/HeettShahh', '_blank');
        break;

      case 'languages':
        addToHistory(`
🌐 Languages:
  🇮🇳 Hindi — Native
  🇮🇳 Gujarati — Native
  🇺🇸 English — Full Professional
  🇫🇷 French — Elementary
        `, 'success');
        break;

      case 'certifications':
        addToHistory(`
📜 Certifications:
  ✅ International Tutor — College Reading & Learning Association
  ✅ Intro to AI — Great Learning
  ✅ Programming w/ JavaScript — Google
  ✅ CS50 — Harvard University
  ✅ Programming w/ Python — Programming Hero
        `, 'success');
        break;

      case 'awards':
        addToHistory(`
🏆 Honors & Awards:
  🎖️ Dean's List — UAB (Fall 2023, Spring 2025, Fall 2025)
  🎓 UAB International Scholarship Recipient (Aug 2023)
        `, 'success');
        break;

      case 'hobbies':
        addToHistory(`
🎯 Hobbies:
  📈 Stock Market Analysis & Trading
  🧮 Mathematical Puzzles
  🏏 Cricket & Sports
  🎮 Competitive Gaming
  📚 Reading (Finance & Tech)
        `, 'success');
        break;

      case 'contact':
        addToHistory(`
📧 Email: heetshah@uab.edu
🐙 GitHub: github.com/HeettShahh
💼 LinkedIn: linkedin.com/in/heetshahh
📍 Birmingham, Alabama

Or scroll down to the contact section! 📬
        `, 'success');
        break;

      case 'theme': {
        const themeName = args[0] as ThemeName;
        if (themeName && themeConfig[themeName]) {
          setTheme(themeName);
          addToHistory(`🎨 Theme changed to ${themeConfig[themeName].name}! ${themeConfig[themeName].icon}`, 'success');
          triggerAnimation('theme-change');
        } else {
          const themes = Object.entries(themeConfig).map(([key, val]) => `  ${val.icon} ${key.padEnd(14)} - ${val.description}`).join('\n');
          addToHistory(`Available themes:\n${themes}\n\nUsage: theme <name>`, 'output');
        }
        break;
      }

      case 'animate': {
        const animType = args[0] || 'confetti';
        if (ANIMATIONS.includes(animType)) {
          triggerAnimation(animType);
          addToHistory(`✨ Animation triggered: ${animType}!`, 'success');
        } else {
          addToHistory(`Available animations: ${ANIMATIONS.join(', ')}`, 'output');
        }
        break;
      }

      case 'secret':
        addToHistory(SECRETS[Math.floor(Math.random() * SECRETS.length)], 'success');
        triggerAnimation('confetti');
        break;

      case 'joke':
        addToHistory(JOKES[Math.floor(Math.random() * JOKES.length)], 'success');
        break;

      case 'motivate':
        addToHistory(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)], 'success');
        break;

      case 'coffee':
        addToHistory(`☕ Here's your virtual coffee:\n\n    ( (\n     ) )\n   ........\n   |      |]\n   \\      /\n    \`----'\n\n   Heet's fuel of choice during coding sessions!`, 'success');
        break;

      case 'beer':
        addToHistory(`🍺 Here's your virtual beer:\n\n    .~~~~.\n    i====i_\n    |cccc|_)\n    |    |\n    \`----'\n\n   It's 5 o'clock somewhere!`, 'success');
        break;

      case 'party':
        addToHistory('🎉🎊🥳 PARTY TIME! 🪩✨🎈', 'success');
        triggerAnimation('confetti');
        break;

      case 'dance':
        addToHistory(`🕺💃 Let's dance!\n\n   ┌(・。・)┘♪  └(・。・)┐♪`, 'success');
        break;

      case 'rickroll':
        addToHistory(`🎵 Never gonna give you up...\n🎵 Never gonna let you down...\n\nYou just got Rickrolled! 🕺`, 'success');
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
      case 'hello': {
        const greetings = ["👋 Hey there! Welcome to Heet's portfolio!", "🙌 Hello! Feel free to explore!", "😊 Hi! Type 'about' to learn about Heet!", "🎉 Welcome! Try 'skills' or 'projects'!"];
        addToHistory(greetings[Math.floor(Math.random() * greetings.length)], 'success');
        break;
      }

      case 'bye':
        addToHistory("👋 Goodbye! Thanks for visiting Heet's portfolio!", 'success');
        break;

      case 'love':
        addToHistory('💕 Heet loves coding too! Especially TypeScript, Python, and C++.', 'success');
        break;

      case 'hate':
        addToHistory('💔 No hate here! Only passion for math and code. 🧮', 'output');
        break;

      case 'why':
        addToHistory('🤔 Because math explains everything. And code implements it.', 'output');
        break;

      case 'how':
        addToHistory('🔮 React + TypeScript + Framer Motion + lots of coffee ☕', 'output');
        break;

      case 'what':
        addToHistory("🤷 This is Heet Shah's interactive portfolio! Type 'help' for commands.", 'output');
        break;

      case 'who':
        addToHistory('👤 Heet Shah — Applied Math & CS @ UAB, Junior Full Stack Engineer & Data Analytics Intern. Type "about" for more!', 'output');
        break;

      case 'where':
        addToHistory('📍 Birmingham, Alabama — at the University of Alabama at Birmingham.', 'output');
        break;

      case 'when':
        addToHistory(`⏳ Right now: ${new Date().toLocaleString()}. Heet graduates in 2027!`, 'output');
        break;

      case 'sleep':
        addToHistory("😴 Sleep? Heet's shipping microservices, drone CV pipelines, and tutoring athletes.", 'output');
        break;

      case 'eat':
        addToHistory('🍕 *nom nom nom* Indian food and pizza are Heet\'s favorites!', 'success');
        break;

      case 'money':
        addToHistory("💰 Check the Stock Market playground! Heet's into quant finance.", 'output');
        break;

      case 'work':
        addToHistory("💼 Full Stack Engineer @ Y Stem and Chess + Data Analytics Intern @ ISS. Type 'experience' for details!", 'output');
        break;

      case 'play':
        addToHistory('🎮 Check out the Skill Arcade in the playgrounds! Mini-games await.', 'success');
        break;

      case 'code':
        addToHistory(`💻 Heet codes in:\n   Python 🐍 | TypeScript 🌐 | C++ ⚡ | C 🔧 | Swift 📱 | SQL 🗄️ | MATLAB 📊\n   Stack: React 18, Node/Express, FastAPI, Firebase, Socket.io, Docker`, 'success');
        break;

      case 'debug':
        addToHistory(`🐛 Debugging Heet's portfolio...\n\n   Found 0 bugs (suspicious)\n   Found 7 playgrounds ✅\n   Found 1 genius developer 🧠`, 'success');
        break;

      case 'deploy':
        addToHistory(`🚀 Deploying...\n\n   ▓▓▓▓▓▓▓▓▓▓ 100%\n\n   Portfolio is LIVE on Lovable Cloud! ☁️`, 'success');
        break;

      case 'rm':
        if (args[0] === '-rf' || args.includes('-rf')) {
          addToHistory("🚫 Nice try! Heet's portfolio is protected by math. 🧮", 'error');
        } else {
          addToHistory("🗑️ You can't delete things from here!", 'error');
        }
        break;

      case 'git':
        if (args[0] === 'push') addToHistory('git push --force? You monster! 😱', 'error');
        else if (args[0] === 'commit') addToHistory('✅ git commit -m "another day, another feature"', 'success');
        else addToHistory('🔀 Check Heet\'s GitHub: github.com/HeettShahh', 'output');
        break;

      case 'npm':
        addToHistory(`📦 npm installing...\n\n   added 847293 packages in 47m\n   found 9999 vulnerabilities\n\n   Just another day in JavaScript land!`, 'output');
        break;

      case 'vim':
        addToHistory('🔒 You are now stuck in Vim forever. (hint: :q!)', 'error');
        break;

      case 'emacs':
        addToHistory('⌨️ Emacs? Heet prefers VS Code, but respects the classics.', 'output');
        break;

      case 'sing':
        addToHistory('🎤 La la la... Heet sings in the shower (don\'t tell anyone) 🤫', 'success');
        break;

      case 'wake':
        addToHistory('⏰ Already awake! This terminal never sleeps.', 'output');
        break;

      case 'ls':
        addToHistory(`
📁 Sections available:
  hero/        about/       skills/      projects/
  experience/  education/   hobbies/     contact/
  certificates/  playgrounds/
        `, 'output');
        break;

      case 'whoami':
        addToHistory("guest@heetshah-portfolio:~$ You're a visitor exploring Heet Shah's interactive portfolio! 👋", 'success');
        break;

      case 'date':
        addToHistory(`📅 ${new Date().toString()}`, 'output');
        break;

      case 'clear':
        clearHistory();
        break;

      case 'exit':
        addToHistory('👋 Closing terminal... Come back anytime!', 'success');
        setTimeout(() => setIsOpen(false), 500);
        break;

      case 'matrix':
        addToHistory('🟢 Entering the Matrix... Wake up, Neo. The Matrix has you. Follow the white rabbit. 🐇', 'success');
        triggerAnimation('matrix');
        break;

      case 'hack':
        addToHistory(`
[██████████████████████] 100%

╔═══════════════════════════════════════╗
║  ACCESS GRANTED                        ║
║  Welcome, elite hacker. 🔓             ║
║                                        ║
║  Just kidding! But Heet appreciates    ║
║  your curiosity. Try 'secret' 😎      ║
╚═══════════════════════════════════════╝
        `, 'success');
        triggerAnimation('glow');
        break;

      case 'sudo': {
        const sudoResponses = [
          "🔐 Nice try! Only Heet has sudo access here.",
          "🛡️ Permission denied. Try 'coffee' instead.",
          "⚠️ sudo: requires being a UAB Dean's List student!",
        ];
        addToHistory(sudoResponses[Math.floor(Math.random() * sudoResponses.length)], 'error');
        break;
      }

      case 'neofetch':
        addToHistory(`
        .--.          guest@heetshah-portfolio
       |o_o |         ────────────────────────
       |:_/ |         OS: Portfolio OS v2.0
      //   \\ \\        Host: Lovable Cloud ☁️
     (|     | )       Kernel: React 18.3.1
    /'\\_   _/\`\\       Developer: Heet Shah
    \\___)=(___/       GPA: 3.46 | Dean's List x3
                      Shell: Terminal.tsx
                      Theme: ${themeConfig[theme].name} ${themeConfig[theme].icon}
                      Skills: Python, TS, C++, React, FastAPI
                      Status: Open to Opportunities ✅
        `, 'success');
        break;

      case 'fortune':
        addToHistory(`🔮 ${MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]}`, 'output');
        break;

      case 'cowsay': {
        const message = args.join(' ') || 'Heet Shah rocks!';
        addToHistory(`
  ${'_'.repeat(message.length + 2)}
 < ${message} >
  ${'-'.repeat(message.length + 2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||
        `, 'output');
        break;
      }

      case 'goto': {
        const section = args[0];
        if (section) {
          const element = document.getElementById(section);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            addToHistory(`🚀 Navigating to ${section}...`, 'success');
          } else {
            addToHistory(`❌ Section "${section}" not found. Try 'ls' to see available sections.`, 'error');
          }
        } else {
          addToHistory("Usage: goto <section>\nTry: goto projects, goto skills, goto contact", 'error');
        }
        break;
      }

      case 'cat': {
        const s = args[0];
        if (s === 'projects') addToHistory("📁 Projects: Anthem AI (drone traffic monitoring), Portal (logistics marketplace), Chat-Native Logistics venture, C++ Tensor & Matrix Library, Best B4 iOS App, Sokoban (C), Student Info AI, Networking & Probability repos", 'output');
        else if (s === 'skills') addToHistory("🛠️ Skills: Python, TypeScript, C++, C, Swift, SQL | React 18, Node/Express, FastAPI, Socket.io | PostgreSQL, MongoDB, Firestore | Firebase, Docker, AWS, CI/CD | YOLOv8, OpenCV, PyTorch | Tableau, GA4, A/B Testing | Linear Algebra, Calculus, Statistics", 'output');
        else if (s === 'about') addToHistory("📄 Heet Shah — Applied Math & CS @ UAB, 3.46 GPA, 3x Dean's List, Finance Minor | Jr Full Stack Engineer + Data Analytics Intern", 'output');
        else if (s === 'experience') addToHistory("💼 Jr Full Stack Engineer @ Y Stem and Chess, Data Analytics & Research Intern @ ISS, SASS Math Tutor, Dean's Office Assistant, Fizz Ambassador, Sports Academy TA", 'output');
        else if (s) addToHistory(`📄 Use 'goto ${s}' to navigate there!`, 'output');
        else addToHistory('Usage: cat <section>', 'error');
        break;
      }

      case 'credits':
        addToHistory(`
┌─ Credits ─────────────────────────────────────────────────┐
│                                                            │
│  🎨 Design & Development: Heet Shah                        │
│  🛠️  Built with: React, TypeScript, Tailwind, Framer       │
│  ☁️  Hosted on: Lovable Cloud                              │
│  🎓 University of Alabama at Birmingham                    │
│  ❤️  Made with love, math, and lots of coffee              │
│                                                            │
└────────────────────────────────────────────────────────────┘
        `, 'success');
        break;

      case 'weather': {
        const weathers = [
          "🌞 Sunny in Birmingham! Perfect for coding on campus.",
          "🌧️ Raining bugs... bring an umbrella to UAB!",
          "⛈️ Thunderstorm of deadlines approaching!",
          "🌈 Rainbow of successful deploys!",
        ];
        addToHistory(weathers[Math.floor(Math.random() * weathers.length)], 'success');
        break;
      }

      default:
        if (trimmedCommand) addToHistory(getSarcasticResponse(), 'error');
    }

    setCurrentInput('');
  }, [clearHistory, theme, setTheme, triggerAnimation]);

  return (
    <TerminalContext.Provider value={{ isOpen, history, currentInput, suggestions, toggleTerminal, setCurrentInput, executeCommand, clearHistory }}>
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminal() {
  const context = useContext(TerminalContext);
  if (!context) throw new Error('useTerminal must be used within TerminalProvider');
  return context;
}
