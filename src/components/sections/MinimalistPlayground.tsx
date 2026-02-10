import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { Palette, Move, RotateCcw } from 'lucide-react';

function ZenGarden() {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const rippleIdRef = useRef(0);

  const handleClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = ++rippleIdRef.current;
    setRipples(prev => [...prev.slice(-8), { x, y, id }]);
  };

  return (
    <div className="relative h-64 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 overflow-hidden cursor-pointer border border-gray-200/20"
      onClick={handleClick}>
      {/* Zen lines */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div key={i} className="absolute w-full border-t border-gray-300/30 dark:border-gray-700/30"
          style={{ top: `${(i + 1) * 8}%` }}
          animate={{ x: [0, 5 * (i % 2 === 0 ? 1 : -1), 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
      {ripples.map(r => (
        <motion.div key={r.id} className="absolute rounded-full border border-gray-400/50 dark:border-gray-500/50 pointer-events-none"
          style={{ left: r.x, top: r.y, x: '-50%', y: '-50%' }}
          initial={{ width: 0, height: 0, opacity: 0.8 }}
          animate={{ width: 200, height: 200, opacity: 0 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
      ))}
      <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-gray-400">Click to create ripples</p>
    </div>
  );
}

function TypographyExplorer() {
  const fonts = ['serif', 'sans-serif', 'monospace'];
  const [fontIdx, setFontIdx] = useState(0);
  const [weight, setWeight] = useState(400);

  return (
    <div className="space-y-4">
      <motion.div className="text-center p-8 rounded-xl bg-white/5 border border-white/10"
        style={{ fontFamily: fonts[fontIdx], fontWeight: weight }}>
        <motion.p className="text-4xl mb-2" layout>Typography</motion.p>
        <motion.p className="text-lg opacity-60" layout>is the art of arrangement</motion.p>
      </motion.div>
      <div className="flex gap-3 justify-center">
        {fonts.map((f, i) => (
          <button key={f} onClick={() => setFontIdx(i)}
            className={`px-3 py-1.5 rounded text-sm transition-all ${fontIdx === i ? 'bg-white text-black' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}
            style={{ fontFamily: f }}>{f}</button>
        ))}
      </div>
      <input type="range" min={100} max={900} step={100} value={weight}
        onChange={e => setWeight(Number(e.target.value))}
        className="w-full accent-white/60" />
      <p className="text-center text-xs text-white/40">Weight: {weight}</p>
    </div>
  );
}

function GeometryCanvas() {
  const [shapes, setShapes] = useState<{ type: string; x: number; y: number; rotation: number }[]>([
    { type: 'circle', x: 25, y: 30, rotation: 0 },
    { type: 'square', x: 60, y: 50, rotation: 45 },
    { type: 'triangle', x: 40, y: 70, rotation: 0 },
  ]);

  return (
    <div className="relative h-48 rounded-xl bg-white/5 border border-white/10 overflow-hidden">
      {shapes.map((s, i) => (
        <motion.div key={i} className="absolute cursor-grab"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          drag dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
          animate={{ rotate: s.rotation }} whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
          {s.type === 'circle' && <div className="w-12 h-12 rounded-full border-2 border-white/40" />}
          {s.type === 'square' && <div className="w-10 h-10 border-2 border-white/40 rotate-45" />}
          {s.type === 'triangle' && (
            <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[35px] border-l-transparent border-r-transparent border-b-white/40" />
          )}
        </motion.div>
      ))}
      <p className="absolute bottom-2 left-0 right-0 text-center text-xs text-white/30">Drag shapes around</p>
    </div>
  );
}

export default function MinimalistPlayground() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [tab, setTab] = useState<'zen' | 'type' | 'geo'>('zen');

  return (
    <section ref={ref} id="minimalist-playground" className="relative py-20">
      <motion.div className="container mx-auto px-4"
        initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
        <div className="text-center mb-8">
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-4"
            initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.2, type: 'spring' }}>
            <Palette className="w-4 h-4" />
            <span className="text-sm opacity-70">Design Studio</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Less is More</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the beauty of simplicity through interactive minimalist experiences.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-6">
          {[
            { id: 'zen' as const, label: 'Zen Garden', icon: Move },
            { id: 'type' as const, label: 'Typography', icon: Palette },
            { id: 'geo' as const, label: 'Geometry', icon: RotateCcw },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                tab === t.id ? 'bg-white text-black font-medium' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}>
              <t.icon className="w-4 h-4" /><span className="hidden md:inline">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl p-6">
          {tab === 'zen' && <ZenGarden />}
          {tab === 'type' && <TypographyExplorer />}
          {tab === 'geo' && <GeometryCanvas />}
        </div>
      </motion.div>
    </section>
  );
}
