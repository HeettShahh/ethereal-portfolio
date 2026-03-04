import { useTheme, ThemeName } from '@/contexts/ThemeContext';
import GalaxySection from './GalaxySection';
import SkillTreeSection from './SkillTreeSection';
import LivingMathSection from './LivingMathSection';
import FinanceSection from './FinanceSection';
import TechPlayground from './TechPlayground';
import MinimalistPlayground from './MinimalistPlayground';
import GlassPlayground from './GlassPlayground';
import ProfessionalPlayground from './ProfessionalPlayground';
import GalaxyPlayground from './GalaxyPlayground';
import MathPlayground from './MathPlayground';
import StockPlayground from './StockPlayground';

type PlaygroundKey = 'galaxy' | 'skilltree' | 'math' | 'finance' | 'tech' | 'minimalist' | 'glass' | 'arcade' | 'cosmic' | 'mathlab' | 'stocklab';

const themePlaygrounds: Record<ThemeName, PlaygroundKey[]> = {
  professional: ['arcade', 'galaxy', 'skilltree', 'math', 'finance', 'tech', 'mathlab', 'stocklab'],
  galaxy: ['cosmic', 'galaxy', 'skilltree', 'mathlab'],
  tech: ['tech', 'skilltree', 'arcade', 'mathlab'],
  minimalist: ['minimalist', 'skilltree', 'mathlab'],
  math: ['math', 'mathlab', 'skilltree', 'galaxy'],
  stock: ['finance', 'stocklab', 'skilltree', 'tech'],
  glass: ['glass', 'skilltree', 'cosmic', 'mathlab'],
};

export default function ThemePlayground() {
  const { theme } = useTheme();
  const sections = themePlaygrounds[theme];

  return (
    <>
      {sections.includes('arcade') && <ProfessionalPlayground />}
      {sections.includes('cosmic') && <GalaxyPlayground />}
      {sections.includes('galaxy') && <GalaxySection />}
      {sections.includes('tech') && <TechPlayground />}
      {sections.includes('minimalist') && <MinimalistPlayground />}
      {sections.includes('glass') && <GlassPlayground />}
      {sections.includes('skilltree') && <SkillTreeSection />}
      {sections.includes('math') && <LivingMathSection />}
      {sections.includes('mathlab') && <MathPlayground />}
      {sections.includes('finance') && <FinanceSection />}
      {sections.includes('stocklab') && <StockPlayground />}
    </>
  );
}
