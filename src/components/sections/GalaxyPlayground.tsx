import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useMemo } from 'react';
import { Star, Rocket, Telescope, Orbit } from 'lucide-react';

// ─── Constellation Drawer ───
function ConstellationDrawer() {
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPoints(prev => [...prev, { x: e.clientX - rect.left, y: e.clientY - rect.top }]);
  };

  return (
    <div className="space-y-3">
      <svg ref={svgRef} onClick={handleClick}
        className="w-full h-64 rounded-xl bg-slate-950 border border-purple-500/20 cursor-crosshair">
        {/* Background stars */}
        {useMemo(() => Array.from({ length: 50 }).map((_, i) => (
          <motion.circle key={i} cx={Math.random() * 100 + '%'} cy={Math.random() * 100 + '%'} r={Math.random() * 1.5 + 0.5}
            fill="white" animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }} />
        )), [])}
        {/* Lines */}
        {points.map((p, i) => i > 0 && (
          <motion.line key={`l-${i}`} x1={points[i - 1].x} y1={points[i - 1].y} x2={p.x} y2={p.y}
            stroke="rgba(168,85,247,0.6)" strokeWidth="1.5"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3 }} />
        ))}
        {/* Points */}
        {points.map((p, i) => (
          <motion.circle key={`p-${i}`} cx={p.x} cy={p.y} r="4" fill="#a855f7"
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
            <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
          </motion.circle>
        ))}
      </svg>
      <div className="flex justify-between items-center text-sm">
        <span className="text-white/40">Click to draw your constellation ({points.length} stars)</span>
        <button onClick={() => setPoints([])} className="px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors">Clear</button>
      </div>
    </div>
  );
}

// ─── Gravity Simulator ───
function GravitySimulator() {
  const [bodies, setBodies] = useState([
    { x: 200, y: 130, vx: 0, vy: 1, mass: 20, color: '#f59e0b' },
    { x: 300, y: 130, vx: 0, vy: -1, mass: 15, color: '#3b82f6' },
    { x: 250, y: 80, vx: 1, vy: 0, mass: 10, color: '#ef4444' },
  ]);
  const [trails, setTrails] = useState<{ x: number; y: number; color: string }[][]>([[], [], []]);
  const animRef = useRef<number>();
  const bodiesRef = useRef(bodies);

  // Keep bodiesRef in sync with bodies state
  useEffect(() => {
    bodiesRef.current = bodies;
  }, [bodies]);

  useEffect(() => {
    const G = 0.5;
    const step = () => {
      setBodies(prev => {
        const next = prev.map(b => ({ ...b }));
        for (let i = 0; i < next.length; i++) {
          for (let j = i + 1; j < next.length; j++) {
            const dx = next[j].x - next[i].x;
            const dy = next[j].y - next[i].y;
            const dist = Math.max(Math.sqrt(dx * dx + dy * dy), 10);
            const f = (G * next[i].mass * next[j].mass) / (dist * dist);
            const ax = (f * dx) / dist;
            const ay = (f * dy) / dist;
            next[i].vx += ax / next[i].mass;
            next[i].vy += ay / next[i].mass;
            next[j].vx -= ax / next[j].mass;
            next[j].vy -= ay / next[j].mass;
          }
        }
        next.forEach(b => { b.x += b.vx; b.y += b.vy; });
        
        // Update trails using the new body positions
        setTrails(prevTrails => prevTrails.map((t, i) => {
          const body = next[i];
          if (!body) return t;
          return [...t.slice(-40), { x: body.x, y: body.y, color: body.color }];
        }));
        
        return next;
      });
      animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);
    return () => {
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
      }
    };
  }, []); // Remove bodies from dependency array to prevent infinite loop

  const reset = () => {
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
    }
    setBodies([
      { x: 200, y: 130, vx: 0, vy: 1, mass: 20, color: '#f59e0b' },
      { x: 300, y: 130, vx: 0, vy: -1, mass: 15, color: '#3b82f6' },
      { x: 250, y: 80, vx: 1, vy: 0, mass: 10, color: '#ef4444' },
    ]);
    setTrails([[], [], []]);
  };

  return (
    <div className="space-y-3">
      <svg viewBox="0 0 500 260" className="w-full h-64 rounded-xl bg-slate-950 border border-purple-500/20">
        {trails.map((trail, ti) =>
          trail.map((p, pi) => pi > 0 && (
            <line key={`t-${ti}-${pi}`} x1={trail[pi - 1].x} y1={trail[pi - 1].y} x2={p.x} y2={p.y}
              stroke={p.color} strokeWidth="1" opacity={pi / trail.length * 0.5} />
          ))
        )}
        {bodies.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.mass / 3} fill={b.color}
            filter={`drop-shadow(0 0 ${b.mass / 2}px ${b.color})`} />
        ))}
      </svg>
      <div className="flex justify-between text-sm">
        <span className="text-white/40">3-body gravitational simulation</span>
        <button onClick={reset} className="px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors">Reset</button>
      </div>
    </div>
  );
}

// ─── Planet Size Comparison ───
function PlanetComparison() {
  const planets = [
    { name: 'Mercury', size: 8, color: '#9ca3af', dist: '57.9M km' },
    { name: 'Venus', size: 15, color: '#f59e0b', dist: '108.2M km' },
    { name: 'Earth', size: 16, color: '#3b82f6', dist: '149.6M km' },
    { name: 'Mars', size: 11, color: '#ef4444', dist: '227.9M km' },
    { name: 'Jupiter', size: 45, color: '#d97706', dist: '778.5M km' },
    { name: 'Saturn', size: 38, color: '#eab308', dist: '1.43B km' },
  ];

  return (
    <div className="flex items-end justify-center gap-4 h-48 pb-4">
      {planets.map((p, i) => (
        <motion.div key={p.name} className="flex flex-col items-center gap-2 group cursor-pointer"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
          whileHover={{ y: -10 }}>
          <motion.div className="rounded-full" style={{ width: p.size * 2, height: p.size * 2, backgroundColor: p.color, boxShadow: `0 0 ${p.size}px ${p.color}50` }}
            animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }} />
          <span className="text-[10px] text-white/50 group-hover:text-white/80 transition-colors">{p.name}</span>
          <span className="text-[8px] text-white/30 hidden group-hover:block">{p.dist}</span>
        </motion.div>
      ))}
    </div>
  );
}

export default function GalaxyPlayground() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [tab, setTab] = useState<'constellation' | 'gravity' | 'planets'>('constellation');

  return (
    <section ref={ref} id="galaxy-playground" className="relative py-20">
      <motion.div className="container mx-auto px-4"
        initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
        <div className="text-center mb-8">
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-4"
            initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.2, type: 'spring' }}>
            <Telescope className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300">Space Lab</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            Cosmic Playground
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Draw constellations, simulate gravity, and explore the scale of our solar system.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {[
            { id: 'constellation' as const, label: 'Draw Stars', icon: Star },
            { id: 'gravity' as const, label: '3-Body Problem', icon: Orbit },
            { id: 'planets' as const, label: 'Planet Scale', icon: Rocket },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                tab === t.id ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium scale-105' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}>
              <t.icon className="w-4 h-4" /><span className="hidden md:inline">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl p-6 max-w-2xl mx-auto">
          {tab === 'constellation' && <ConstellationDrawer />}
          {tab === 'gravity' && <GravitySimulator />}
          {tab === 'planets' && <PlanetComparison />}
        </div>
      </motion.div>
    </section>
  );
}
