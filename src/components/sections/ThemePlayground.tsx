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

/**
 * Theme-specific playground sections.
 * Each theme gets its own dedicated playgrounds plus shared ones.
 */

type PlaygroundKey = 'galaxy' | 'skilltree' | 'math' | 'finance' | 'tech' | 'minimalist' | 'glass' | 'arcade' | 'cosmic';

const themePlaygrounds: Record<ThemeName, PlaygroundKey[]> = {
  professional: ['arcade', 'galaxy', 'skilltree', 'math', 'finance', 'tech'],
  galaxy: ['cosmic', 'galaxy', 'skilltree'],
  tech: ['tech', 'skilltree', 'arcade'],
  minimalist: ['minimalist', 'skilltree'],
  math: ['math', 'skilltree'],
  stock: ['finance', 'skilltree'],
  glass: ['glass', 'skilltree', 'cosmic'],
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
      {sections.includes('finance') && <FinanceSection />}
    </>
  );
}
