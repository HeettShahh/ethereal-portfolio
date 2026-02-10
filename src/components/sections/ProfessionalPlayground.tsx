import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { Cpu, Zap, Box, Gamepad2, Code2, Trophy } from 'lucide-react';

// ─── Reaction Speed Test ───
function ReactionTest() {
  const [state, setState] = useState<'waiting' | 'ready' | 'done'>('done');
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const start = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setState('waiting');
    setReactionTime(null);
    timerRef.current = setTimeout(() => {
      setState('ready');
      setStartTime(Date.now());
    }, 1500 + Math.random() * 3000);
  };

  const click = () => {
    if (state === 'ready') {
      const t = Date.now() - startTime;
      setReactionTime(t);
      setState('done');
      if (!best || t < best) setBest(t);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    } else if (state === 'waiting') {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setState('done');
      setReactionTime(-1);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="space-y-4">
      <motion.div
        onClick={state === 'done' ? start : click}
        className={`h-48 rounded-xl flex flex-col items-center justify-center cursor-pointer text-white font-bold text-lg transition-colors ${
          state === 'waiting' ? 'bg-red-500/80' : state === 'ready' ? 'bg-emerald-500/80' : 'bg-slate-700/80'
        }`}
        whileTap={{ scale: 0.97 }}
      >
        {state === 'waiting' && <p>Wait for green...</p>}
        {state === 'ready' && <p>CLICK NOW!</p>}
        {state === 'done' && reactionTime === -1 && <p>Too early! Click to retry</p>}
        {state === 'done' && reactionTime !== null && reactionTime > 0 && (
          <>
            <p className="text-3xl">{reactionTime}ms</p>
            <p className="text-sm opacity-70 mt-1">Click to try again</p>
          </>
        )}
      </motion.div>
      <div className="flex justify-between text-sm">
        <button onClick={start} className="px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors">Start</button>
        {best && <span className="text-amber-400 flex items-center gap-1"><Trophy className="w-4 h-4" /> Best: {best}ms</span>}
      </div>
    </div>
  );
}

// ─── Memory Card Game ───
function MemoryGame() {
  const icons = ['🚀', '⚡', '🎯', '💎', '🔥', '🌟'];
  const [cards, setCards] = useState<{ icon: string; flipped: boolean; matched: boolean }[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const initGame = useCallback(() => {
    const shuffled = [...icons, ...icons]
      .sort(() => Math.random() - 0.5)
      .map(icon => ({ icon, flipped: false, matched: false }));
    setCards(shuffled);
    setSelected([]);
    setMoves(0);
  }, []);

  useEffect(() => { initGame(); }, [initGame]);

  const handleClick = (idx: number) => {
    if (selected.length >= 2 || cards[idx].flipped || cards[idx].matched) return;
    const next = cards.map((c, i) => i === idx ? { ...c, flipped: true } : c);
    setCards(next);
    const newSel = [...selected, idx];
    setSelected(newSel);
    if (newSel.length === 2) {
      setMoves(m => m + 1);
      if (next[newSel[0]].icon === next[newSel[1]].icon) {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => newSel.includes(i) ? { ...c, matched: true } : c));
          setSelected([]);
        }, 400);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => newSel.includes(i) ? { ...c, flipped: false } : c));
          setSelected([]);
        }, 800);
      }
    }
  };

  const allMatched = cards.length > 0 && cards.every(c => c.matched);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-2">
        {cards.map((card, i) => (
          <motion.div key={i} onClick={() => handleClick(i)}
            className={`h-16 rounded-lg flex items-center justify-center text-2xl cursor-pointer border transition-colors ${
              card.flipped || card.matched ? 'bg-white/10 border-emerald-500/40' : 'bg-white/5 border-white/10 hover:bg-white/10'
            }`}
            whileTap={{ scale: 0.9 }}
            initial={false}
            animate={{ 
              scale: card.flipped || card.matched ? 1 : 1,
              opacity: card.matched ? 0.7 : 1
            }}
            transition={{ duration: 0.2 }}>
            {(card.flipped || card.matched) ? card.icon : '❓'}
          </motion.div>
        ))}
      </div>
      <div className="flex justify-between items-center text-sm">
        <span className="text-white/50">Moves: {moves}</span>
        {allMatched && <span className="text-emerald-400 font-bold">🎉 You won in {moves} moves!</span>}
        <button onClick={initGame} className="px-3 py-1.5 rounded-lg bg-white/10 text-white/70 hover:bg-white/20 transition-colors">Reset</button>
      </div>
    </div>
  );
}

// ─── Click Speed Test ───
function ClickSpeedTest() {
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [active, setActive] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!active || timeLeft <= 0) {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      return;
    }
    
    timerRef.current = setTimeout(() => {
      if (timeLeft <= 1) {
        setActive(false);
        setResult(clicks);
        setTimeLeft(0);
      } else {
        setTimeLeft(t => t - 1);
      }
    }, 1000);
    
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [active, timeLeft, clicks]);

  const startTest = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setClicks(0);
    setTimeLeft(5);
    setResult(null);
    setActive(true);
  };

  return (
    <div className="space-y-4">
      <motion.div
        onClick={() => active && setClicks(c => c + 1)}
        className={`h-48 rounded-xl flex flex-col items-center justify-center cursor-pointer ${
          active ? 'bg-gradient-to-br from-blue-500/30 to-purple-500/30 border border-blue-500/40' : 'bg-white/5 border border-white/10'
        }`}
        whileTap={active ? { scale: 0.95 } : {}}>
        {!active && result === null && <p className="text-white/60">Click Start, then click as fast as you can!</p>}
        {active && (
          <>
            <p className="text-5xl font-bold text-white">{clicks}</p>
            <p className="text-white/50 mt-2">{timeLeft}s remaining</p>
          </>
        )}
        {!active && result !== null && (
          <>
            <p className="text-4xl font-bold text-white">{result} clicks</p>
            <p className="text-white/50">{(result / 5).toFixed(1)} CPS</p>
          </>
        )}
      </motion.div>
      <button onClick={startTest} disabled={active}
        className="w-full px-4 py-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors disabled:opacity-50">
        {active ? `${timeLeft}s...` : result !== null ? 'Try Again' : 'Start 5s Test'}
      </button>
    </div>
  );
}

export default function ProfessionalPlayground() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [tab, setTab] = useState<'reaction' | 'memory' | 'speed'>('reaction');

  const tabs = [
    { id: 'reaction' as const, label: 'Reaction Test', icon: Zap },
    { id: 'memory' as const, label: 'Memory Game', icon: Gamepad2 },
    { id: 'speed' as const, label: 'Click Speed', icon: Cpu },
  ];

  return (
    <section ref={ref} id="professional-playground" className="relative py-20">
      <motion.div className="container mx-auto px-4"
        initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
        <div className="text-center mb-8">
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/30 mb-4"
            initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.2, type: 'spring' }}>
            <Gamepad2 className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Skill Arcade</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Test Your Skills
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Challenge yourself with quick interactive mini-games that test reaction time, memory, and speed.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                tab === t.id ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-medium scale-105' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}>
              <t.icon className="w-4 h-4" /><span className="hidden md:inline">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl p-6 max-w-xl mx-auto">
          {tab === 'reaction' && <ReactionTest />}
          {tab === 'memory' && <MemoryGame />}
          {tab === 'speed' && <ClickSpeedTest />}
        </div>
      </motion.div>
    </section>
  );
}
