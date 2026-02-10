import { useTheme, ThemeName } from '@/contexts/ThemeContext';
import GalaxySection from './GalaxySection';
import SkillTreeSection from './SkillTreeSection';
import LivingMathSection from './LivingMathSection';
import FinanceSection from './FinanceSection';
import TechPlayground from './TechPlayground';
import MinimalistPlayground from './MinimalistPlayground';
import GlassPlayground from './GlassPlayground';

/**
 * Theme-specific playground sections.
 * Each theme gets its own dedicated playgrounds plus shared ones.
 */

const themePlaygrounds: Record<ThemeName, ('galaxy' | 'skilltree' | 'math' | 'finance' | 'tech' | 'minimalist' | 'glass')[]> = {
  professional: ['galaxy', 'skilltree', 'math', 'finance', 'tech'],
  galaxy: ['galaxy', 'skilltree'],
  tech: ['tech', 'skilltree'],
  minimalist: ['minimalist', 'skilltree'],
  math: ['math', 'skilltree'],
  stock: ['finance', 'skilltree'],
  glass: ['glass', 'skilltree', 'galaxy'],
};

export default function ThemePlayground() {
  const { theme } = useTheme();
  const sections = themePlaygrounds[theme];

  return (
    <>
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
