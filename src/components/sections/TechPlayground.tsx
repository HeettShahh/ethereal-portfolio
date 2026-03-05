import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { Cpu, Binary, Braces, Wifi, Database, Terminal as TermIcon } from 'lucide-react';

function SortVisualizer() {
  const [bars, setBars] = useState<number[]>([]);
  const [sorting, setSorting] = useState(false);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [algo, setAlgo] = useState<'bubble' | 'quick' | 'insertion' | 'selection'>('bubble');
  const sortingRef = useRef(false);

  const generateBars = useCallback(() => {
    setBars(Array.from({ length: 40 }, () => 10 + Math.random() * 90));
    setActiveIndices([]);
  }, []);

  useEffect(() => { generateBars(); }, [generateBars]);

  const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

  const bubbleSort = async (arr: number[]) => {
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (!sortingRef.current) return;
        setActiveIndices([j, j + 1]);
        if (arr[j] > arr[j + 1]) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        setBars([...arr]);
        await delay(15);
      }
    }
  };

  const insertionSort = async (arr: number[]) => {
    for (let i = 1; i < arr.length; i++) {
      let j = i;
      while (j > 0 && arr[j - 1] > arr[j]) {
        if (!sortingRef.current) return;
        setActiveIndices([j, j - 1]);
        [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];
        setBars([...arr]);
        await delay(15);
        j--;
      }
    }
  };

  const selectionSort = async (arr: number[]) => {
    for (let i = 0; i < arr.length; i++) {
      let minIdx = i;
      for (let j = i + 1; j < arr.length; j++) {
        if (!sortingRef.current) return;
        setActiveIndices([minIdx, j]);
        if (arr[j] < arr[minIdx]) minIdx = j;
        await delay(15);
      }
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      setBars([...arr]);
    }
  };

  const quickSortHelper = async (arr: number[], low: number, high: number) => {
    if (low >= high || !sortingRef.current) return;
    const pivot = arr[high];
    let i = low;
    for (let j = low; j < high; j++) {
      if (!sortingRef.current) return;
      setActiveIndices([j, high]);
      if (arr[j] < pivot) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        i++;
      }
      setBars([...arr]);
      await delay(15);
    }
    [arr[i], arr[high]] = [arr[high], arr[i]];
    setBars([...arr]);
    await quickSortHelper(arr, low, i - 1);
    await quickSortHelper(arr, i + 1, high);
  };

  const runSort = async () => {
    if (sorting) return;
    setSorting(true);
    sortingRef.current = true;
    const arr = [...bars];
    switch (algo) {
      case 'bubble': await bubbleSort(arr); break;
      case 'insertion': await insertionSort(arr); break;
      case 'selection': await selectionSort(arr); break;
      case 'quick': await quickSortHelper(arr, 0, arr.length - 1); break;
    }
    setActiveIndices([]);
    setSorting(false);
    sortingRef.current = false;
  };

  const stopSort = () => { sortingRef.current = false; };

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-[2px] h-48 bg-black/30 rounded-lg p-3">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-sm transition-all duration-[15ms]"
            style={{ height: `${h}%`, backgroundColor: activeIndices.includes(i) ? '#f59e0b' : '#34d399' }} />
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {(['bubble', 'insertion', 'selection', 'quick'] as const).map(a => (
          <button key={a} onClick={() => !sorting && setAlgo(a)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${algo === a ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}>
            {a.charAt(0).toUpperCase() + a.slice(1)} Sort
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <button onClick={runSort} disabled={sorting}
          className="px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 text-sm hover:bg-emerald-500/30 transition-colors disabled:opacity-50">
          {sorting ? 'Sorting...' : 'Sort'}
        </button>
        {sorting && (
          <button onClick={stopSort} className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 text-sm hover:bg-red-500/30 transition-colors">Stop</button>
        )}
        <button onClick={generateBars} disabled={sorting}
          className="px-4 py-2 rounded-lg bg-white/10 text-white/70 text-sm hover:bg-white/20 transition-colors disabled:opacity-50">Shuffle</button>
      </div>
    </div>
  );
}

function BinaryRain() {
  const [streams, setStreams] = useState<{ chars: string[]; x: number; speed: number }[]>([]);

  useEffect(() => {
    setStreams(
      Array.from({ length: 20 }, () => ({
        chars: Array.from({ length: 15 }, () => Math.random() > 0.5 ? '1' : '0'),
        x: Math.random() * 100,
        speed: 3 + Math.random() * 5,
      }))
    );
  }, []);

  return (
    <div className="relative h-56 overflow-hidden rounded-lg bg-black/40 font-mono text-xs">
      {streams.map((stream, i) => (
        <motion.div key={i} className="absolute flex flex-col text-emerald-400/60"
          style={{ left: `${stream.x}%` }}
          animate={{ y: ['-100%', '250%'] }}
          transition={{ duration: stream.speed, repeat: Infinity, ease: 'linear', delay: i * 0.2 }}>
          {stream.chars.map((c, j) => (
            <span key={j} style={{ opacity: 0.3 + (j / stream.chars.length) * 0.7 }}>{c}</span>
          ))}
        </motion.div>
      ))}
      <p className="absolute bottom-3 left-0 right-0 text-center text-white/30 text-sm">The Matrix has you...</p>
    </div>
  );
}

function NetworkGraph() {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const [packets, setPackets] = useState<{ from: number; to: number; progress: number; id: number }[]>([]);
  const packetId = useRef(0);

  const nodes = [
    { x: 150, y: 50, label: 'Client', color: '#3b82f6' },
    { x: 50, y: 130, label: 'CDN', color: '#f59e0b' },
    { x: 150, y: 130, label: 'Load Balancer', color: '#22c55e' },
    { x: 250, y: 130, label: 'Auth', color: '#ef4444' },
    { x: 80, y: 210, label: 'API Server', color: '#8b5cf6' },
    { x: 220, y: 210, label: 'Cache', color: '#ec4899' },
    { x: 100, y: 280, label: 'Database', color: '#14b8a6' },
    { x: 200, y: 280, label: 'Queue', color: '#f97316' },
  ];

  const edges = [[0,1],[0,2],[0,3],[1,4],[2,4],[2,5],[3,5],[4,6],[4,7],[5,6],[5,7]];

  useEffect(() => {
    const interval = setInterval(() => {
      const edge = edges[Math.floor(Math.random() * edges.length)];
      const id = ++packetId.current;
      setPackets(prev => [...prev.slice(-10), { from: edge[0], to: edge[1], progress: 0, id }]);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const anim = setInterval(() => {
      setPackets(prev => prev.map(p => ({ ...p, progress: p.progress + 0.04 })).filter(p => p.progress <= 1));
    }, 30);
    return () => clearInterval(anim);
  }, []);

  return (
    <div className="space-y-3">
      <svg viewBox="0 0 300 320" className="w-full h-72 rounded-xl bg-slate-950 border border-emerald-500/20">
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
            stroke={hoveredNode === a || hoveredNode === b ? 'rgba(52,211,153,0.5)' : 'rgba(52,211,153,0.12)'}
            strokeWidth={hoveredNode === a || hoveredNode === b ? 2 : 1} className="transition-all duration-300" />
        ))}
        {/* Packets */}
        {packets.map(p => {
          const from = nodes[p.from];
          const to = nodes[p.to];
          const x = from.x + (to.x - from.x) * p.progress;
          const y = from.y + (to.y - from.y) * p.progress;
          return <circle key={p.id} cx={x} cy={y} r="3" fill="#34d399" opacity={1 - p.progress * 0.5}>
            <animate attributeName="r" values="2;4;2" dur="0.5s" repeatCount="indefinite" />
          </circle>;
        })}
        {nodes.map((n, i) => (
          <g key={i} onMouseEnter={() => setHoveredNode(i)} onMouseLeave={() => setHoveredNode(null)} className="cursor-pointer">
            <circle cx={n.x} cy={n.y} r={hoveredNode === i ? 22 : 18} fill={`${n.color}30`} stroke={n.color} strokeWidth={hoveredNode === i ? 2 : 1}
              className="transition-all duration-200" />
            <text x={n.x} y={n.y + 3} textAnchor="middle" fill={n.color} fontSize="7" fontFamily="monospace" fontWeight="bold">{n.label}</text>
          </g>
        ))}
      </svg>
      <p className="text-center text-white/40 text-sm">Live network packets flowing through architecture • Hover nodes to highlight</p>
    </div>
  );
}

export default function TechPlayground() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [activeTab, setActiveTab] = useState<'sort' | 'binary' | 'network'>('sort');

  const tabs = [
    { id: 'sort' as const, label: 'Sort Algorithms', icon: Braces },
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
            Visualize sorting algorithms, explore data flows, and interact with CS concepts in real-time.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === t.id ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-medium scale-105' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}>
              <t.icon className="w-4 h-4" /><span className="hidden md:inline">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl p-6 max-w-3xl mx-auto">
          {activeTab === 'sort' && <SortVisualizer />}
          {activeTab === 'binary' && <BinaryRain />}
          {activeTab === 'network' && <NetworkGraph />}
        </div>
      </motion.div>
    </section>
  );
}
