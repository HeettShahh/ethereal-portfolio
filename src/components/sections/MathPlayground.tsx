import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { Calculator, Triangle, Hash, Sigma } from 'lucide-react';

// ─── Interactive Graphing Calculator ───
function GraphingCalculator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fn, setFn] = useState<'sin' | 'cos' | 'tan' | 'x²' | 'x³' | '1/x'>('sin');
  const [amplitude, setAmplitude] = useState(1);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width = canvas.offsetWidth * 2;
    const h = canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);
    const cw = w / 2, ch = h / 2;

    ctx.clearRect(0, 0, cw, ch);

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < cw; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ch); ctx.stroke(); }
    for (let y = 0; y < ch; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke(); }

    // Axes
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, ch / 2); ctx.lineTo(cw, ch / 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cw / 2, 0); ctx.lineTo(cw / 2, ch); ctx.stroke();

    // Function
    const evalFn = (x: number) => {
      switch (fn) {
        case 'sin': return amplitude * Math.sin(x + phase);
        case 'cos': return amplitude * Math.cos(x + phase);
        case 'tan': return amplitude * Math.tan(x + phase);
        case 'x²': return amplitude * x * x * 0.1;
        case 'x³': return amplitude * x * x * x * 0.02;
        case '1/x': return x === 0 ? 0 : amplitude / x;
      }
    };

    const scaleX = 40, scaleY = 40;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = '#f59e0b';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    let started = false;
    for (let px = 0; px < cw; px++) {
      const x = (px - cw / 2) / scaleX;
      const y = evalFn(x);
      if (Math.abs(y) > 10) { started = false; continue; }
      const py = ch / 2 - y * scaleY;
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Labels
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '10px monospace';
    ctx.fillText('x', cw - 15, ch / 2 - 5);
    ctx.fillText('y', cw / 2 + 5, 12);
  }, [fn, amplitude, phase]);

  return (
    <div className="space-y-4">
      <canvas ref={canvasRef} className="w-full h-56 rounded-xl bg-slate-950 border border-amber-500/20" />
      <div className="flex flex-wrap gap-2 justify-center">
        {(['sin', 'cos', 'tan', 'x²', 'x³', '1/x'] as const).map(f => (
          <button key={f} onClick={() => setFn(f)}
            className={`px-3 py-1.5 rounded-lg text-sm font-mono transition-all ${fn === f ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}>
            f(x) = {f}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-white/40 block mb-1">Amplitude: {amplitude.toFixed(1)}</label>
          <input type="range" min={0.1} max={3} step={0.1} value={amplitude}
            onChange={e => setAmplitude(Number(e.target.value))}
            className="w-full accent-amber-500" />
        </div>
        <div>
          <label className="text-xs text-white/40 block mb-1">Phase: {phase.toFixed(1)}</label>
          <input type="range" min={0} max={6.28} step={0.1} value={phase}
            onChange={e => setPhase(Number(e.target.value))}
            className="w-full accent-amber-500" />
        </div>
      </div>
    </div>
  );
}

// ─── Fractal Explorer (Mandelbrot) ───
function FractalExplorer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [maxIter, setMaxIter] = useState(50);
  const [zoom, setZoom] = useState(1);
  const [centerX, setCenterX] = useState(-0.5);
  const [centerY, setCenterY] = useState(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = 300, h = 200;
    canvas.width = w; canvas.height = h;
    const imgData = ctx.createImageData(w, h);

    const scale = 3 / zoom;
    for (let px = 0; px < w; px++) {
      for (let py = 0; py < h; py++) {
        const x0 = centerX + (px - w / 2) * scale / w;
        const y0 = centerY + (py - h / 2) * scale / h;
        let x = 0, y = 0, iter = 0;
        while (x * x + y * y <= 4 && iter < maxIter) {
          const tmp = x * x - y * y + x0;
          y = 2 * x * y + y0;
          x = tmp;
          iter++;
        }
        const idx = (py * w + px) * 4;
        if (iter === maxIter) {
          imgData.data[idx] = imgData.data[idx + 1] = imgData.data[idx + 2] = 0;
        } else {
          const t = iter / maxIter;
          imgData.data[idx] = Math.floor(9 * (1 - t) * t * t * t * 255);
          imgData.data[idx + 1] = Math.floor(15 * (1 - t) * (1 - t) * t * t * 255);
          imgData.data[idx + 2] = Math.floor(8.5 * (1 - t) * (1 - t) * (1 - t) * t * 255);
        }
        imgData.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }, [maxIter, zoom, centerX, centerY]);

  useEffect(() => { draw(); }, [draw]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const scale = 3 / zoom;
    setCenterX(centerX + (px - rect.width / 2) * scale / rect.width);
    setCenterY(centerY + (py - rect.height / 2) * scale / rect.height);
    setZoom(z => z * 2);
  };

  return (
    <div className="space-y-4">
      <canvas ref={canvasRef} onClick={handleClick}
        className="w-full h-52 rounded-xl border border-amber-500/20 cursor-zoom-in object-contain" style={{ imageRendering: 'pixelated' }} />
      <div className="flex justify-between items-center text-sm">
        <span className="text-white/40">Click to zoom • Zoom: {zoom}x</span>
        <div className="flex gap-2">
          <button onClick={() => { setZoom(1); setCenterX(-0.5); setCenterY(0); }}
            className="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 transition-colors text-sm">Reset</button>
        </div>
      </div>
      <div>
        <label className="text-xs text-white/40 block mb-1">Detail (iterations): {maxIter}</label>
        <input type="range" min={20} max={200} step={10} value={maxIter}
          onChange={e => setMaxIter(Number(e.target.value))} className="w-full accent-amber-500" />
      </div>
    </div>
  );
}

// ─── Number Theory Visualizer ───
function NumberTheory() {
  const [mode, setMode] = useState<'primes' | 'fibonacci' | 'collatz'>('primes');
  const [collatzN, setCollatzN] = useState(27);

  const isPrime = (n: number) => {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) return false;
    return true;
  };

  const primes = Array.from({ length: 100 }, (_, i) => i + 1);

  const fibonacci = (() => {
    const seq = [1, 1];
    for (let i = 2; i < 20; i++) seq.push(seq[i - 1] + seq[i - 2]);
    return seq;
  })();

  const collatz = (() => {
    const seq = [collatzN];
    let n = collatzN;
    while (n !== 1 && seq.length < 200) {
      n = n % 2 === 0 ? n / 2 : 3 * n + 1;
      seq.push(n);
    }
    return seq;
  })();

  const maxCollatz = Math.max(...collatz);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-center flex-wrap">
        {([
          { id: 'primes' as const, label: 'Prime Sieve' },
          { id: 'fibonacci' as const, label: 'Fibonacci' },
          { id: 'collatz' as const, label: 'Collatz Conjecture' },
        ]).map(m => (
          <button key={m.id} onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all ${mode === m.id ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}>
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'primes' && (
        <div className="grid grid-cols-10 gap-1">
          {primes.map(n => (
            <motion.div key={n}
              className={`w-full aspect-square rounded flex items-center justify-center text-xs font-mono ${
                isPrime(n) ? 'bg-amber-500/30 text-amber-300 border border-amber-500/40' : 'bg-white/5 text-white/30'
              }`}
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ delay: n * 0.01 }}
              whileHover={{ scale: 1.3, zIndex: 10 }}>
              {n}
            </motion.div>
          ))}
        </div>
      )}

      {mode === 'fibonacci' && (
        <div className="flex items-end gap-1 h-48 overflow-x-auto pb-2">
          {fibonacci.map((n, i) => (
            <motion.div key={i}
              className="flex-shrink-0 w-8 bg-gradient-to-t from-amber-500/60 to-amber-300/40 rounded-t text-center"
              style={{ height: `${(n / fibonacci[fibonacci.length - 1]) * 100}%` }}
              initial={{ height: 0 }} animate={{ height: `${(n / fibonacci[fibonacci.length - 1]) * 100}%` }}
              transition={{ delay: i * 0.08, duration: 0.5 }}>
              <span className="text-[8px] text-white/60 block mt-1">{n}</span>
            </motion.div>
          ))}
        </div>
      )}

      {mode === 'collatz' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs text-white/40 block mb-1">Starting number: {collatzN}</label>
            <input type="range" min={2} max={100} value={collatzN}
              onChange={e => setCollatzN(Number(e.target.value))} className="w-full accent-amber-500" />
          </div>
          <div className="flex items-end gap-[2px] h-40 overflow-x-auto">
            {collatz.map((n, i) => (
              <motion.div key={i}
                className="flex-shrink-0 w-2 bg-gradient-to-t from-amber-500/80 to-orange-400/60 rounded-t"
                style={{ height: `${(n / maxCollatz) * 100}%` }}
                initial={{ height: 0 }} animate={{ height: `${(n / maxCollatz) * 100}%` }}
                transition={{ delay: i * 0.02 }}
              />
            ))}
          </div>
          <p className="text-xs text-white/40 text-center">{collatz.length} steps to reach 1</p>
        </div>
      )}
    </div>
  );
}

export default function MathPlayground() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [tab, setTab] = useState<'graph' | 'fractal' | 'numbers'>('graph');

  return (
    <section ref={ref} id="math-playground" className="relative py-20">
      <motion.div className="container mx-auto px-4"
        initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
        <div className="text-center mb-8">
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 mb-4"
            initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.2, type: 'spring' }}>
            <Sigma className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-amber-300">Math Lab</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
            Math Playground
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore mathematical beauty through interactive visualizations—graph functions, zoom into fractals, and discover number patterns.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {([
            { id: 'graph' as const, label: 'Graphing Calculator', icon: Calculator },
            { id: 'fractal' as const, label: 'Fractal Explorer', icon: Triangle },
            { id: 'numbers' as const, label: 'Number Theory', icon: Hash },
          ]).map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                tab === t.id ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black font-medium scale-105' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}>
              <t.icon className="w-4 h-4" /><span className="hidden md:inline">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl p-6 max-w-2xl mx-auto">
          {tab === 'graph' && <GraphingCalculator />}
          {tab === 'fractal' && <FractalExplorer />}
          {tab === 'numbers' && <NumberTheory />}
        </div>
      </motion.div>
    </section>
  );
}
