import { lazy, Suspense, useRef, type LazyExoticComponent, type ComponentType } from 'react';
import { useInView } from 'framer-motion';
import { useTheme, ThemeName } from '@/contexts/ThemeContext';

const modules = {
  galaxy: lazy(() => import('./GalaxySection')),
  skilltree: lazy(() => import('./SkillTreeSection')),
  math: lazy(() => import('./LivingMathSection')),
  finance: lazy(() => import('./FinanceSection')),
  tech: lazy(() => import('./TechPlayground')),
  minimalist: lazy(() => import('./MinimalistPlayground')),
  glass: lazy(() => import('./GlassPlayground')),
  arcade: lazy(() => import('./ProfessionalPlayground')),
  cosmic: lazy(() => import('./GalaxyPlayground')),
  mathlab: lazy(() => import('./MathPlayground')),
  stocklab: lazy(() => import('./StockPlayground')),
};
type PlaygroundKey = keyof typeof modules;

const themePlaygrounds: Record<ThemeName, PlaygroundKey[]> = {
  professional: ['arcade', 'galaxy', 'skilltree', 'math', 'finance', 'tech', 'mathlab', 'stocklab'],
  galaxy: ['cosmic', 'galaxy', 'skilltree', 'mathlab'],
  tech: ['tech', 'skilltree', 'arcade', 'mathlab'],
  minimalist: ['minimalist', 'skilltree', 'mathlab'],
  math: ['math', 'mathlab', 'skilltree', 'galaxy'],
  stock: ['finance', 'stocklab', 'skilltree', 'tech'],
  glass: ['glass', 'skilltree', 'cosmic', 'mathlab'],
};
// Preserve the existing order and retain state once a demo has been explored.
const displayOrder: PlaygroundKey[] = ['arcade', 'cosmic', 'galaxy', 'tech', 'minimalist', 'glass', 'skilltree', 'math', 'mathlab', 'finance', 'stocklab'];

function DeferredDemo({ Demo }: { Demo: LazyExoticComponent<ComponentType> }) {
  const ref = useRef<HTMLDivElement>(null);
  const nearViewport = useInView(ref, { once: true, margin: '400px 0px' });
  const placeholder = <div className="flex min-h-[640px] items-center justify-center text-sm text-muted-foreground">Explore the next demo below</div>;
  return <div ref={ref} className="relative z-10" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 640px' }}>
    {nearViewport ? <Suspense fallback={placeholder}><Demo /></Suspense> : placeholder}
  </div>;
}

export default function ThemePlayground() {
  const { theme } = useTheme();
  const sections = themePlaygrounds[theme];
  return <>{displayOrder.filter(key => sections.includes(key)).map(key => <DeferredDemo key={key} Demo={modules[key]} />)}</>;
}
