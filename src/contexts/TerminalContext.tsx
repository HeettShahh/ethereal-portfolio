import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { useTheme, ThemeName, themeConfig } from './ThemeContext';
import { profile, experience, projects, skills, education, honors, certifications, RESUME_URL } from '@/data/profile';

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
  'help', 'ask', 'about', 'skills', 'projects', 'experience', 'contact',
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
  ask: 'Ask the AI assistant (ask <question>)',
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
  "Command not found. Type 'help' to see available commands.",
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

async function askAssistant(question: string): Promise<string> {
  const resp = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/portfolio-chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}` },
    body: JSON.stringify({ messages: [{ role: 'user', content: question }] }),
  });
  if (!resp.ok) throw new Error('The assistant is unavailable right now. Please try again shortly.');
  const raw = await resp.text();
  let out = '';
  for (const line of raw.split('\n')) {
    if (!line.startsWith('data: ')) continue;
    const data = line.slice(6).trim();
    if (data === '[DONE]') break;
    try { out += JSON.parse(data).choices?.[0]?.delta?.content ?? ''; } catch { /* partial line */ }
  }
  return out.trim() || 'No answer received.';
}

export function TerminalProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState<Command[]>([
    {
      input: '',
      output: `
╔═══════════════════════════════════════════════════════════╗
║  Heet Shah - Portfolio Terminal                             ║
║  Type 'help' for available commands                        ║
║  Press Ctrl+\` to toggle terminal                           ║
║                                                             ║
║  Try: about, experience, ask <question>                    ║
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
    setHistory([{ input: '', output: 'Terminal cleared.', timestamp: new Date(), type: 'system' }]);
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

      case 'ask': {
        const q = command.trim().slice(3).trim();
        if (!q) { addToHistory("Usage: ask <question>\nExample: ask why should we hire Heet?", 'error'); break; }
        addToHistory('Asking the portfolio assistant...', 'system');
        askAssistant(q)
          .then(ans => setHistory(prev => [...prev, { input: '', output: ans, timestamp: new Date(), type: 'success' }]))
          .catch((e: Error) => setHistory(prev => [...prev, { input: '', output: e.message, timestamp: new Date(), type: 'error' }]));
        break;
      }

      case 'about':
        addToHistory(`Heet Shah
${profile.title}
${profile.location}

${profile.summary}

Current: Associate Software Engineer @ Kolossos Capital Management & Meridian Creative Group
Education: B.S. Mathematics + B.A. Computer Science (Finance minor), UAB, May 2027
Type 'experience', 'projects', 'skills', or 'resume' for more.`, 'success');
        break;

      case 'skills':
        addToHistory(skills.map(g => `${g.group.padEnd(20)} ${g.items.join(', ')}`).join('\n'), 'success');
        break;

      case 'projects':
        addToHistory(projects.map((p, i) => `${i + 1}. ${p.name} - ${p.subtitle}\n   ${p.stack.join(', ')}\n   ${p.points[0]}${p.link ? `\n   ${p.link}` : ''}`).join('\n\n') + `\n\nType 'goto projects' to view them on the page.`, 'output');
        break;

      case 'experience':
        addToHistory(experience.map(e => `${e.role} - ${e.company}\n${e.period}\n${e.points.map(pt => `  - ${pt}`).join('\n')}`).join('\n\n'), 'success');
        break;

      case 'education':
        addToHistory(`University of Alabama at Birmingham\n${education.map(e => `  ${e.degree} (${e.detail}) - ${e.period}`).join('\n')}\n  Cumulative GPA: 3.51\n  Honors: ${honors.join(', ')}`, 'success');
        break;

      case 'gpa':
        addToHistory(`Cumulative GPA: 3.51 / 4.0\nHonors: ${honors.join(', ')}`, 'success');
        break;

      case 'resume':
        addToHistory(`Downloading resume (PDF)...`, 'success');
        { const a = document.createElement('a'); a.href = RESUME_URL; a.download = 'Heet_Shah_Resume.pdf'; document.body.appendChild(a); a.click(); a.remove(); }
        break;

      case 'linkedin':
        addToHistory(`LinkedIn: linkedin.com/in/heetshahh (opening...)`, 'success');
        window.open(profile.linkedin, '_blank');
        break;

      case 'github':
        addToHistory(`GitHub: github.com/HeettShahh (opening...)`, 'success');
        window.open(profile.github, '_blank');
        break;

      case 'languages':
        addToHistory(`English (fluent), Hindi (native)`, 'success');
        break;

      case 'certifications':
        addToHistory(certifications.map(c => `  - ${c.name} - ${c.issuer}`).join('\n'), 'success');
        break;

      case 'awards':
        addToHistory(honors.map(h => `  - ${h}`).join('\n'), 'success');
        break;

      case 'hobbies':
        addToHistory(`Tutoring advanced mathematics, sports, and following financial markets.`, 'success');
        break;

      case 'contact':
        addToHistory(`Email:    ${profile.email}\nPhone:    ${profile.phone}\nLinkedIn: linkedin.com/in/heetshahh\nGitHub:   github.com/HeettShahh\nLocation: ${profile.location}\n\nOr use the contact form: goto contact`, 'success');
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
        addToHistory('Heet Shah, Associate Software Engineer and Math/CS student at UAB. Type "about" for more.', 'output');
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
        addToHistory("Associate Software Engineer @ Kolossos Capital Management & Meridian Creative Group. Type 'experience' for details.", 'output');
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
    \\___)=(___/       GPA: 3.51 | Dean's List
                      Shell: Terminal.tsx
                      Theme: ${themeConfig[theme].name} ${themeConfig[theme].icon}
                      Role: Associate Software Engineer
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
        else if (s === 'about') addToHistory("Heet Shah - Math & CS at UAB, Finance minor, 3.51 GPA, Dean's List | Associate Software Engineer", 'output');
        else if (s === 'experience') addToHistory(experience.map(e => `${e.role} @ ${e.company}`).join('\n'), 'output');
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
