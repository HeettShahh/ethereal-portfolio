import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';

/** A bounded, compositor-only ambient layer shared by all seven themes. */
export default function AnimatedBackground() {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !document.hidden);
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  return (
    <div aria-hidden="true" className="ambient-background fixed inset-0 z-0 overflow-hidden pointer-events-none" data-ambient-theme={theme} data-paused={reducedMotion || !visible}>
      <div className="ambient-wash absolute inset-0" />
      <div className="ambient-grid absolute inset-0" />
      <svg className="ambient-geometry absolute right-[-12%] top-[7%] h-[min(85vh,900px)] w-[min(100vw,1000px)] text-accent" viewBox="0 0 800 800" fill="none">
        {theme === 'galaxy' ? <>
          {[160, 230, 310].map(r => <ellipse key={r} cx="400" cy="400" rx={r} ry={r * .45} stroke="currentColor" strokeWidth="1" transform={`rotate(-25 400 400)`} />)}
          <circle cx="400" cy="400" r="95" stroke="currentColor" strokeWidth="2" />
          <circle cx="400" cy="400" r="65" fill="currentColor" opacity=".12" />
        </> : theme === 'math' ? <>
          <path d="M50 400H750M400 50V750" stroke="currentColor" opacity=".4" />
          <path d="M50 400C125 160 200 160 275 400S425 640 500 400S650 160 750 400" stroke="currentColor" strokeWidth="2" />
          {[110, 180, 290].map(r => <circle key={r} cx="400" cy="400" r={r} stroke="currentColor" opacity=".3" />)}
        </> : theme === 'stock' ? <>
          <path d="M80 640L165 520L245 560L340 410L425 450L510 270L600 330L720 130" stroke="currentColor" strokeWidth="2" />
          {[200, 340, 480, 620].map(y => <path key={y} d={`M80 ${y}H720`} stroke="currentColor" opacity=".2" />)}
        </> : theme === 'tech' ? <>
          {[0, 1, 2, 3].map(i => <path key={i} d={`M${90+i*120} 80V${250+i*70}H${210+i*120}V720`} stroke="currentColor" />)}
          {[210, 330, 450, 570].map((x,i) => <circle key={x} cx={x} cy={250+i*70} r="6" fill="currentColor" />)}
        </> : <>
          {[170, 245, 320].map((r,i) => <rect key={r} x={400-r} y={400-r} width={r*2} height={r*2} rx={theme === 'glass' ? r*.5 : 2} stroke="currentColor" transform={`rotate(${i*15-15} 400 400)`} />)}
          <circle cx="400" cy="400" r="95" stroke="currentColor" />
        </>}
      </svg>
    </div>
  );
}
