import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Radio, Car, Gauge, Timer } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';

type Level = 'Free flow' | 'Moderate' | 'Heavy' | 'Gridlock';
interface Zone { id: string; name: string; capacity: number; base: number; counts: number[] }
interface Alert { id: number; time: string; zone: string; level: Level; count: number }

const ZONES: Omit<Zone, 'counts'>[] = [
  { id: 'Z1', name: 'I-65 & University Blvd', capacity: 140, base: 70 },
  { id: 'Z2', name: '20th St S & 5th Ave', capacity: 90, base: 45 },
  { id: 'Z3', name: 'Red Mountain Expy', capacity: 160, base: 95 },
  { id: 'Z4', name: 'Highland Ave & Clairmont', capacity: 70, base: 30 },
  { id: 'Z5', name: 'I-20/59 Downtown', capacity: 180, base: 120 },
  { id: 'Z6', name: 'Lakeshore Pkwy', capacity: 100, base: 55 },
];

const TICK_MS = 2000; // matches the dashboard's 2-second polling interval
const WINDOW = 30; // 30 ticks = 60 seconds of history per zone

export function levelFor(ratio: number): Level {
  if (ratio < 0.5) return 'Free flow';
  if (ratio < 0.75) return 'Moderate';
  if (ratio < 0.95) return 'Heavy';
  return 'Gridlock';
}

const levelStyle: Record<Level, string> = {
  'Free flow': 'bg-accent/15 text-accent',
  Moderate: 'bg-secondary text-secondary-foreground',
  Heavy: 'bg-primary/15 text-primary',
  Gridlock: 'bg-destructive/15 text-destructive',
};

function nextCount(z: Zone, t: number) {
  const prev = z.counts[z.counts.length - 1] ?? z.base;
  const wave = Math.sin(t / 12 + z.base) * z.base * 0.25;
  const noise = (Math.random() - 0.5) * z.base * 0.25;
  const surge = Math.random() < 0.03 ? z.capacity * 0.4 : 0;
  const target = z.base + wave + surge;
  return Math.max(0, Math.round(prev * 0.6 + (target + noise) * 0.4));
}

const avg = (a: number[]) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0);

function Dashboard() {
  const [zones, setZones] = useState<Zone[]>(() => ZONES.map((z) => ({ ...z, counts: [z.base] })));
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [latency, setLatency] = useState(140);
  const [running, setRunning] = useState(true);
  const tick = useRef(0);
  const alertId = useRef(0);
  const lastLevel = useRef<Record<string, Level>>({});

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      tick.current += 1;
      setLatency(Math.round(120 + Math.random() * 70));
      setZones((prev) => {
        const next = prev.map((z) => ({ ...z, counts: [...z.counts, nextCount(z, tick.current)].slice(-WINDOW) }));
        const newAlerts: Alert[] = [];
        next.forEach((z) => {
          const c = z.counts[z.counts.length - 1];
          const lvl = levelFor(c / z.capacity);
          if ((lvl === 'Heavy' || lvl === 'Gridlock') && lastLevel.current[z.id] !== lvl) {
            newAlerts.push({ id: ++alertId.current, time: new Date().toLocaleTimeString(), zone: z.name, level: lvl, count: c });
          }
          lastLevel.current[z.id] = lvl;
        });
        if (newAlerts.length) setAlerts((a) => [...newAlerts, ...a].slice(0, 12));
        return next;
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [running]);

  const chartData = useMemo(() => {
    const len = zones[0].counts.length;
    return Array.from({ length: len }, (_, i) => {
      const row: Record<string, number> = { t: i - len + 1 };
      zones.forEach((z) => (row[z.id] = z.counts[i] ?? 0));
      return row;
    });
  }, [zones]);

  const total = zones.reduce((s, z) => s + z.counts[z.counts.length - 1], 0);
  const congested = zones.filter((z) => ['Heavy', 'Gridlock'].includes(levelFor(z.counts[z.counts.length - 1] / z.capacity))).length;
  const colors = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--destructive))', 'hsl(var(--muted-foreground))', 'hsl(var(--foreground))', 'hsl(var(--ring))'];

  const exportCsv = () => {
    const rows = ['zone,window_avg_10s,window_avg_30s,window_avg_60s,latest,level'];
    zones.forEach((z) => {
      const c = z.counts;
      rows.push([z.name, avg(c.slice(-5)).toFixed(1), avg(c.slice(-15)).toFixed(1), avg(c).toFixed(1), c[c.length - 1], levelFor(c[c.length - 1] / z.capacity)].join(','));
    });
    const url = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'anthem-traffic-report.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/60">
        <div className="container mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
          <Link to="/#projects" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back to portfolio</Link>
          <div className="flex items-center gap-2 text-sm"><Radio className={`h-4 w-4 ${running ? 'text-accent animate-pulse' : 'text-muted-foreground'}`} />{running ? 'Live feed' : 'Paused'}</div>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-10 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-2">Anthem AI</p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Traffic monitoring dashboard</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl">Drone video feeds are scored by a YOLOv8 vehicle detector. This demo replays the detection stream for six Birmingham corridors with 2-second updates, rolling averages, and congestion alerts. The data is simulated.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setRunning((r) => !r)}>{running ? 'Pause' : 'Resume'}</Button>
            <Button onClick={exportCsv}>Export CSV</Button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Car, label: 'Vehicles in view', value: total },
            { icon: AlertTriangle, label: 'Congested zones', value: `${congested} / ${zones.length}` },
            { icon: Gauge, label: 'Detection accuracy', value: '95.4%' },
            { icon: Timer, label: 'Frame-to-UI latency', value: `${latency} ms` },
          ].map((k) => (
            <div key={k.label} className="rounded-xl border border-border/60 bg-card p-4">
              <k.icon className="h-4 w-4 text-muted-foreground mb-2" />
              <div className="text-2xl font-semibold tabular-nums">{k.value}</div>
              <div className="text-xs text-muted-foreground">{k.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 rounded-xl border border-border/60 bg-card p-4">
            <h2 className="font-medium mb-4">Vehicle count, last 60 seconds</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="t" tickFormatter={(v) => `${v * 2}s`} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  {zones.map((z, i) => <Line key={z.id} type="monotone" dataKey={z.id} name={z.name} stroke={colors[i]} dot={false} strokeWidth={2} isAnimationActive={false} />)}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="rounded-xl border border-border/60 bg-card p-4">
            <h2 className="font-medium mb-4">Congestion alerts</h2>
            {alerts.length === 0 ? <p className="text-sm text-muted-foreground">No alerts yet. Watching all zones…</p> : (
              <ul className="space-y-3 max-h-72 overflow-auto">
                {alerts.map((a) => (
                  <li key={a.id} className="text-sm border-b border-border/40 pb-2">
                    <div className="flex justify-between gap-2"><span className="font-medium">{a.zone}</span><span className="text-xs text-muted-foreground">{a.time}</span></div>
                    <span className={`inline-block mt-1 rounded px-2 py-0.5 text-xs ${levelStyle[a.level]}`}>{a.level} · {a.count} vehicles</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <section className="rounded-xl border border-border/60 bg-card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground border-b border-border/60">
              <tr><th className="p-3">Zone</th><th className="p-3">Live</th><th className="p-3">10s avg</th><th className="p-3">30s avg</th><th className="p-3">60s avg</th><th className="p-3">Load</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody>
              {zones.map((z) => {
                const c = z.counts; const live = c[c.length - 1]; const ratio = live / z.capacity; const lvl = levelFor(ratio);
                return (
                  <tr key={z.id} className="border-b border-border/40 last:border-0">
                    <td className="p-3 font-medium">{z.name}</td>
                    <td className="p-3 tabular-nums">{live}</td>
                    <td className="p-3 tabular-nums">{avg(c.slice(-5)).toFixed(0)}</td>
                    <td className="p-3 tabular-nums">{avg(c.slice(-15)).toFixed(0)}</td>
                    <td className="p-3 tabular-nums">{avg(c).toFixed(0)}</td>
                    <td className="p-3 w-40"><div className="h-2 rounded bg-muted"><div className="h-2 rounded bg-primary transition-all" style={{ width: `${Math.min(100, ratio * 100)}%` }} /></div></td>
                    <td className="p-3"><span className={`rounded px-2 py-0.5 text-xs ${levelStyle[lvl]}`}>{lvl}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <p className="text-xs text-muted-foreground">Stack: Python · FastAPI · YOLOv8 · OpenCV · PostgreSQL · JavaFX (original dashboard). This web version is a React re-implementation for the portfolio.</p>
      </main>
    </div>
  );
}

export default function AnthemDashboard() {
  return <ThemeProvider><Dashboard /></ThemeProvider>;
}
