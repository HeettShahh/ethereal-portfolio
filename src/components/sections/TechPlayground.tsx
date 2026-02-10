import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { Cpu, Binary, Braces, Terminal as TermIcon, Wifi, Database } from 'lucide-react';

const ALGORITHMS = [
  { name: 'Bubble Sort', complexity: 'O(n²)', color: '#34d399' },
  { name: 'Quick Sort', complexity: 'O(n log n)', color: '#22d3ee' },
  { name: 'Merge Sort', complexity: 'O(n log n)', color: '#a78bfa' },
  { name: 'Binary Search', complexity: 'O(log n)', color: '#f59e0b' },
];

function SortVisualizer() {
  const [bars, setBars] = useState<number[]>([]);
  const [sorting, setSorting] = useState(false);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const sortingRef = useRef(false);

  const generateBars = useCallback(() => {
    if (sortingRef.current) return;
    setBars(Array.from({ length: 30 }, () => 10 + Math.random() * 90));
    setActiveIndices([]);
  }, []);

  useEffect(() => { generateBars(); }, [generateBars]);

  const bubbleSort = async () => {
    if (sortingRef.current) return;
    sortingRef.current = true;
    setSorting(true);
    const arr = [...bars];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        setActiveIndices([j, j + 1]);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setBars([...arr]);
        }
        await new Promise(r => setTimeout(r, 30));
      }
    }
    setActiveIndices([]);
    sortingRef.current = false;
    setSorting(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-[2px] h-48 bg-black/30 rounded-lg p-3">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-sm"
            style={{
              height: `${h}%`,
              backgroundColor: activeIndices.includes(i) ? '#f59e0b' : '#34d399',
            }}
            initial={false}
            animate={{ height: `${h}%` }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
          />
        ))}
      </div>
      <div className="flex gap-2">
        <button onClick={bubbleSort} disabled={sorting}
          className="px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 text-sm hover:bg-emerald-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
          {sorting ? 'Sorting...' : 'Bubble Sort'}
        </button>
        <button onClick={generateBars} disabled={sorting}
          className="px-4 py-2 rounded-lg bg-white/10 text-white/70 text-sm hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
          Shuffle
        </button>
      </div>
    </div>
  );
}

function BinaryRain() {
  const [streams, setStreams] = useState<{ chars: string[]; x: number; speed: number }[]>([]);

  useEffect(() => {
    setStreams(
      Array.from({ length: 15 }, () => ({
        chars: Array.from({ length: 12 }, () => Math.random() > 0.5 ? '1' : '0'),
        x: Math.random() * 100,
        speed: 3 + Math.random() * 5,
      }))
    );
  }, []);

  return (
    <div className="relative h-48 overflow-hidden rounded-lg bg-black/40 font-mono text-xs">
      {streams.map((stream, i) => (
        <motion.div
          key={i}
          className="absolute flex flex-col text-emerald-400/60"
          style={{ left: `${stream.x}%` }}
          animate={{ y: ['-100%', '200%'] }}
          transition={{ duration: stream.speed, repeat: Infinity, ease: 'linear', delay: i * 0.3 }}
        >
          {stream.chars.map((c, j) => (
            <span key={j} style={{ opacity: 0.3 + (j / stream.chars.length) * 0.7 }}>{c}</span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

function NetworkGraph() {
  const nodes = Array.from({ length: 8 }, (_, i) => ({
    x: 50 + 120 * Math.cos((i / 8) * Math.PI * 2),
    y: 50 + 120 * Math.sin((i / 8) * Math.PI * 2),
    label: ['API', 'DB', 'CDN', 'Auth', 'Cache', 'Queue', 'LB', 'DNS'][i],
  }));

  return (
    <svg viewBox="-100 -100 300 300" className="w-full h-48">
      {nodes.map((n, i) =>
        nodes.slice(i + 1).map((m, j) => (
          <motion.line key={`${i}-${j}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y}
            stroke="rgba(52,211,153,0.15)" strokeWidth="1"
            initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1] }}
            transition={{ duration: 2, delay: (i + j) * 0.1, repeat: Infinity, repeatDelay: 3 }}
          />
        ))
      )}
      {nodes.map((n, i) => (
        <g key={i}>
          <motion.circle cx={n.x} cy={n.y} r="16" fill="rgba(52,211,153,0.2)" stroke="#34d399" strokeWidth="1"
            whileHover={{ scale: 1.3 }} animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="monospace">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function TechPlayground() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [activeTab, setActiveTab] = useState<'sort' | 'binary' | 'network'>('sort');

  const tabs = [
    { id: 'sort' as const, label: 'Algorithm Viz', icon: Braces },
    { id: 'binary' as const, label: 'Binary Rain', icon: Binary },
    { id: 'network' as const, label: 'Network Map', icon: Wifi },
  ];

  return (
    <section ref={ref} id="tech-playground" className="relative py-20">
      <motion.div className="container mx-auto px-4"
        initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
        <div className="text-center mb-8">
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 mb-4"
            initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.2, type: 'spring' }}>
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-emerald-300">Tech Lab</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
            Code Playground
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visualize algorithms, explore data flows, and interact with CS concepts in real-time.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {tabs.map(t => {
            const Icon = t.icon;
            return (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === t.id ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-medium scale-105' : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}>
                <Icon className="w-4 h-4" /><span className="hidden md:inline">{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl p-6">
          {activeTab === 'sort' && (
            <motion.div key="sort" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="grid md:grid-cols-2 gap-6">
                <SortVisualizer />
                <div className="space-y-3">
                  <h3 className="text-white font-semibold mb-3">Complexity Reference</h3>
                  {ALGORITHMS.map(a => (
                    <div key={a.name} className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                      <span style={{ color: a.color }} className="font-mono text-sm">{a.name}</span>
                      <span className="text-white/50 text-sm font-mono">{a.complexity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          {activeTab === 'binary' && (
            <motion.div key="binary" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <BinaryRain />
              <p className="text-center text-white/40 text-sm mt-4">The Matrix has you...</p>
            </motion.div>
          )}
          {activeTab === 'network' && (
            <motion.div key="network" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <NetworkGraph />
              <p className="text-center text-white/40 text-sm mt-4">Hover over nodes to explore the architecture</p>
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { icon: Database, label: 'Databases', val: '5+' },
            { icon: TermIcon, label: 'Languages', val: '8+' },
            { icon: Cpu, label: 'Frameworks', val: '12+' },
            { icon: Wifi, label: 'APIs Built', val: '50+' },
          ].map((s, i) => (
            <motion.div key={s.label}
              className="p-4 rounded-xl bg-white/5 border border-white/10 text-center"
              initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1 }} whileHover={{ scale: 1.05, borderColor: 'rgba(52,211,153,0.4)' }}>
              <s.icon className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{s.val}</p>
              <p className="text-xs text-white/50">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
