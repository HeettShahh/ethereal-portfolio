import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Layers, Droplets, Sparkles } from 'lucide-react';

function GlassCards() {
  const cards = [
    { title: 'Frosted UI', desc: 'Glassmorphism design patterns', gradient: 'from-blue-500/30 to-purple-500/30' },
    { title: 'Blur Effects', desc: 'Layered transparency & depth', gradient: 'from-pink-500/30 to-orange-500/30' },
    { title: 'Light Refraction', desc: 'Dynamic light & color play', gradient: 'from-cyan-500/30 to-emerald-500/30' },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {cards.map((card, i) => (
        <motion.div key={i}
          className={`relative p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br ${card.gradient} border border-white/20 overflow-hidden group cursor-pointer`}
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.15 }}
          whileHover={{ scale: 1.05, y: -5 }}>
          <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <h3 className="text-lg font-bold mb-2">{card.title}</h3>
          <p className="text-sm text-white/60">{card.desc}</p>
          <motion.div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-white/10 blur-xl"
            animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }} />
        </motion.div>
      ))}
    </div>
  );
}

function LiquidBlobs() {
  return (
    <div className="relative h-64 rounded-xl overflow-hidden bg-black/20 border border-white/10">
      {[
        { color: 'bg-blue-500/40', size: 120, x: '20%', y: '30%', dur: 8 },
        { color: 'bg-purple-500/40', size: 100, x: '60%', y: '50%', dur: 10 },
        { color: 'bg-pink-500/40', size: 90, x: '40%', y: '60%', dur: 12 },
        { color: 'bg-cyan-500/40', size: 80, x: '75%', y: '25%', dur: 9 },
      ].map((blob, i) => (
        <motion.div key={i}
          className={`absolute rounded-full ${blob.color} blur-2xl`}
          style={{ width: blob.size, height: blob.size, left: blob.x, top: blob.y }}
          animate={{
            x: [0, 30 * (i % 2 === 0 ? 1 : -1), 0],
            y: [0, -20 * (i % 2 === 0 ? -1 : 1), 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: blob.dur, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-white/30">Liquid glass morphing</p>
    </div>
  );
}

function PrismEffect() {
  const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899'];

  return (
    <div className="relative h-64 rounded-xl overflow-hidden bg-black/30 border border-white/10 flex items-center justify-center">
      <motion.div className="relative w-32 h-32"
        animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
        {/* Prism triangle */}
        <div className="absolute inset-0 border-2 border-white/30" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
        {/* Rainbow beams */}
        {colors.map((color, i) => (
          <motion.div key={i} className="absolute left-1/2 top-1/2 h-[2px] origin-left"
            style={{
              backgroundColor: color,
              width: 150,
              rotate: `${(i - 3) * 8 + 30}deg`,
              opacity: 0.6,
              filter: `blur(1px) drop-shadow(0 0 4px ${color})`,
            }}
            animate={{ opacity: [0.3, 0.8, 0.3], width: [100, 170, 100] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </motion.div>
      <p className="absolute bottom-3 text-xs text-white/30">Light dispersion through glass</p>
    </div>
  );
}

export default function GlassPlayground() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [tab, setTab] = useState<'cards' | 'liquid' | 'prism'>('cards');

  return (
    <section ref={ref} id="glass-playground" className="relative py-20">
      <motion.div className="container mx-auto px-4"
        initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
        <div className="text-center mb-8">
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 mb-4"
            initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.2, type: 'spring' }}>
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Glass Studio</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Glass Playground
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the art of transparency, blur, and light through interactive glass effects.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-6">
          {[
            { id: 'cards' as const, label: 'Glass Cards', icon: Layers },
            { id: 'liquid' as const, label: 'Liquid Blobs', icon: Droplets },
            { id: 'prism' as const, label: 'Light Prism', icon: Sparkles },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                tab === t.id ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}>
              <t.icon className="w-4 h-4" /><span className="hidden md:inline">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl p-6">
          {tab === 'cards' && <GlassCards />}
          {tab === 'liquid' && <LiquidBlobs />}
          {tab === 'prism' && <PrismEffect />}
        </div>
      </motion.div>
    </section>
  );
}
