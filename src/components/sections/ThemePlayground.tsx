import { useTheme, ThemeName } from '@/contexts/ThemeContext';
import GalaxySection from './GalaxySection';
import SkillTreeSection from './SkillTreeSection';
import LivingMathSection from './LivingMathSection';
import FinanceSection from './FinanceSection';

/**
 * Theme-specific playground sections.
 * - Galaxy theme: Black Hole Navigator + Skill Tree
 * - Math theme: Living Mathematics (only)
 * - Stock theme: Finance Simulation (only)  
 * - All themes: Skill Tree is always visible
 * - Other themes: Show all playgrounds
 */

const themePlaygrounds: Record<ThemeName, ('galaxy' | 'skilltree' | 'math' | 'finance')[]> = {
  professional: ['galaxy', 'skilltree', 'math', 'finance'],
  galaxy: ['galaxy', 'skilltree'],
  tech: ['skilltree', 'math', 'finance'],
  minimalist: ['skilltree'],
  math: ['skilltree', 'math'],
  stock: ['skilltree', 'finance'],
  glass: ['galaxy', 'skilltree', 'math', 'finance'],
};

export default function ThemePlayground() {
  const { theme } = useTheme();
  const sections = themePlaygrounds[theme];

  return (
    <>
      {sections.includes('galaxy') && <GalaxySection />}
      {sections.includes('skilltree') && <SkillTreeSection />}
      {sections.includes('math') && <LivingMathSection />}
      {sections.includes('finance') && <FinanceSection />}
    </>
  );
}
