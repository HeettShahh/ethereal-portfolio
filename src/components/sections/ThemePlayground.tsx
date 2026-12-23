import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, GitCompareArrows, Workflow } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { createDataset, measureInsertion, measureMerge, type DatasetOrder, type SortMeasurement } from '@/lib/algorithm-benchmark';
import { experience } from '@/data/profile';

function Distribution({ values, label }: { values: number[]; label: string }) {
  const max = Math.max(1, ...values);
  return <div className="rounded-lg border border-border bg-background/70 p-4">
    <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
    <div role="img" aria-label={`${label}: ${values.length} values`} className="flex h-32 items-end gap-px">
      {values.map((value, i) => <div key={i} className="min-w-0 flex-1 bg-accent/65" style={{ height: `${value / max * 100}%` }} />)}
    </div>
    <div className="mt-3 flex justify-between font-mono text-[10px] text-muted-foreground"><span>INDEX 1</span><span>INDEX {values.length}</span></div>
  </div>;
}

function AlgorithmAnalysis() {
  const [size, setSize] = useState(32);
  const [order, setOrder] = useState<DatasetOrder>('mixed');
  const [results, setResults] = useState<SortMeasurement[] | null>(null);
  const dataset = useMemo(() => createDataset(size, order), [size, order]);
  return <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
    <aside>
      <p className="mb-3 font-mono text-xs text-accent">EXPERIMENT 01</p>
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">Ordering data efficiently</h2>
      <p className="mb-6 text-sm leading-relaxed text-muted-foreground">Compare insertion sort and merge sort on the same deterministic dataset. Change the input shape to see how algorithmic cost changes—not just how an animation looks.</p>
      <div className="space-y-5">
        <div><label id="size-label" className="mb-2 block text-sm font-medium">Dataset size</label><Select value={String(size)} onValueChange={value => { setSize(Number(value)); setResults(null); }}><SelectTrigger aria-labelledby="size-label"><SelectValue /></SelectTrigger><SelectContent>{[16, 32, 64, 128, 256].map(n => <SelectItem key={n} value={String(n)}>{n} values</SelectItem>)}</SelectContent></Select></div>
        <div><label id="order-label" className="mb-2 block text-sm font-medium">Input order</label><Select value={order} onValueChange={value => { setOrder(value as DatasetOrder); setResults(null); }}><SelectTrigger aria-labelledby="order-label"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="mixed">Mixed</SelectItem><SelectItem value="ascending">Already sorted</SelectItem><SelectItem value="descending">Reverse sorted</SelectItem></SelectContent></Select></div>
        <Button className="w-full" onClick={() => setResults([measureInsertion(dataset), measureMerge(dataset)])}>Run comparison <ArrowRight className="ml-2 h-4 w-4" /></Button>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Synthetic data, executed locally. No timing claims: counts represent value comparisons and writes to the working/output arrays, not memory allocations.</p>
    </aside>
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2"><Distribution values={dataset} label="Input distribution" /><Distribution values={results?.[0].sorted ?? dataset} label={results ? 'Sorted output' : 'Output pending'} /></div>
      <div aria-live="polite" className="overflow-x-auto rounded-lg border border-border bg-background/60">
        {results ? <table className="w-full text-left text-sm"><caption className="border-b border-border p-4 text-left font-medium">Measured operations · {size} values</caption><thead className="text-xs text-muted-foreground"><tr><th className="p-4">Algorithm</th><th className="p-4">Comparisons</th><th className="p-4">Array writes</th></tr></thead><tbody>{results.map(r => <tr key={r.name} className="border-t border-border"><th className="p-4 font-medium">{r.name}</th><td className="p-4 font-mono">{r.comparisons.toLocaleString()}</td><td className="p-4 font-mono">{r.writes.toLocaleString()}</td></tr>)}</tbody></table> : <p className="p-6 text-sm text-muted-foreground">Select an input and run the comparison to inspect measured operations.</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 text-sm"><div><h3 className="mb-2 font-medium">Insertion sort</h3><p className="leading-relaxed text-muted-foreground">O(n) on already-sorted inputs; O(n²) in the worst case. Useful for small or nearly ordered datasets, with in-place storage.</p></div><div><h3 className="mb-2 font-medium">Merge sort</h3><p className="leading-relaxed text-muted-foreground">O(n log n) comparison growth across input shapes. Predictable cost, with additional memory for merged output.</p></div></div>
    </div>
  </div>;
}

function ScientificComputing() {
  const research = experience.find(e => e.role === 'Undergraduate Research Assistant');
  return <div>
    <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
      <div><p className="mb-3 font-mono text-xs text-accent">RESEARCH NOTE 02</p><h2 className="mb-4 text-2xl font-semibold tracking-tight">From microscopy to reproducible measurements</h2><p className="text-sm leading-relaxed text-muted-foreground">{research?.company}<br />{research?.period}</p><p className="mt-5 text-sm leading-relaxed text-muted-foreground">O-PTIR image analysis for Advair Diskus and Wixela Inhub samples. This is a summary of reported research work—not a live analysis tool or a claim that experimental data is public.</p></div>
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">{[['24 / 24', 'F1 reference values reproduced'], ['5.35 µm', 'Refined Python median'], ['5.70 µm', 'Mountains reference median']].map(([value,label]) => <div key={label} className="rounded-lg border border-border bg-background/60 p-5"><p className="mb-2 text-2xl font-semibold tracking-tight">{value}</p><p className="text-xs leading-relaxed text-muted-foreground">{label}</p></div>)}</div>
        <div className="rounded-lg border border-border p-5"><h3 className="mb-4 text-sm font-medium">Method and validation</h3><ol className="space-y-5">{[['01', 'Segment', 'Adapt MATLAB/Mountains workflows to Python; investigate thresholding and aggregate-channel differences.'], ['02', 'Classify', 'Distinguish FP, SX, and LH channels using pixel hue and saturation, with attention to small and unclassified particles.'], ['03', 'Validate', 'Compare particle counts and size distributions using D10, D50, D90, SPAN, and GSD against saved reference measurements.']].map(([n,title,text]) => <li key={n} className="flex gap-4"><span className="font-mono text-xs text-accent">{n}</span><div><h4 className="mb-1 text-sm font-medium">{title}</h4><p className="text-sm leading-relaxed text-muted-foreground">{text}</p></div></li>)}</ol></div>
        <p className="text-xs leading-relaxed text-muted-foreground">Across seven test fields, the Python median improved from 3.58 to 5.35 µm; it is not identical to the 5.70 µm Mountains reference. The 24 reproduced F1 values are a separate validation result.</p>
        <Button asChild variant="outline"><Link to="/#experience">Read full research experience <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
      </div>
    </div>
  </div>;
}

function SystemsCaseStudy() {
  return <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
    <div><p className="mb-3 font-mono text-xs text-accent">SYSTEMS NOTE 03</p><h2 className="mb-4 text-2xl font-semibold tracking-tight">Turning detections into decisions</h2><p className="mb-6 text-sm leading-relaxed text-muted-foreground">A traffic-monitoring case study: how video detections become rolling measurements, congestion signals, and an operational view.</p><Button asChild><Link to="/anthem">Open traffic dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link></Button></div>
    <div className="space-y-6"><div className="grid gap-3 sm:grid-cols-3">{[['01 / INPUT', 'Vehicle detections', 'YOLOv8 and OpenCV in the original project.'], ['02 / PROCESS', 'Rolling aggregation', '10-, 30-, and 60-second windows per corridor.'], ['03 / OUTPUT', 'Operational signals', 'Zone load, congestion alerts, and CSV reports.']].map(([n,title,detail]) => <div key={n} className="rounded-lg border border-border bg-background/60 p-5"><p className="mb-5 font-mono text-[10px] text-accent">{n}</p><h3 className="mb-2 text-sm font-medium">{title}</h3><p className="text-xs leading-relaxed text-muted-foreground">{detail}</p></div>)}</div><div className="rounded-lg border border-border p-5"><h3 className="mb-3 text-sm font-medium">Scope and limitations</h3><p className="text-sm leading-relaxed text-muted-foreground">The web dashboard uses simulated detection counts for six Birmingham corridors, updating every two seconds. It demonstrates the interface and aggregation behavior; it does not connect to live drones or run the original Python detector in your browser.</p></div><p className="text-sm leading-relaxed text-muted-foreground">The engineering trade-off: shorter windows respond quickly but are noisier; longer windows smooth fluctuations but react later. Inspect the dashboard’s rolling averages side by side.</p></div>
  </div>;
}

export default function ThemePlayground() {
  return <section className="relative z-10 mx-auto max-w-5xl px-4 pb-24">
    <Tabs defaultValue="algorithms">
      <TabsList className="mb-8 grid h-auto w-full grid-cols-1 gap-1 bg-secondary/70 p-1 sm:grid-cols-3"><TabsTrigger value="algorithms" className="gap-2 py-3"><GitCompareArrows className="h-4 w-4" />Algorithm analysis</TabsTrigger><TabsTrigger value="research" className="gap-2 py-3"><FlaskConical className="h-4 w-4" />Scientific computing</TabsTrigger><TabsTrigger value="systems" className="gap-2 py-3"><Workflow className="h-4 w-4" />Systems case study</TabsTrigger></TabsList>
      <div className="editorial-card rounded-xl border border-border p-5 sm:p-8"><TabsContent value="algorithms" className="mt-0"><AlgorithmAnalysis /></TabsContent><TabsContent value="research" className="mt-0"><ScientificComputing /></TabsContent><TabsContent value="systems" className="mt-0"><SystemsCaseStudy /></TabsContent></div>
    </Tabs>
  </section>;
}
