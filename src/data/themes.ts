export type ThemeName = 'professional' | 'galaxy' | 'tech' | 'minimalist' | 'math' | 'stock' | 'glass';

export const themeConfig: Record<ThemeName, { name: string; description: string; darkOnly?: boolean; icon: string }> = {
  professional: { name: 'Slate', description: 'Navy foundations with crisp blue accents', icon: '◈' },
  galaxy: { name: 'Amethyst', description: 'Deep violet with rose-lit orbital geometry', darkOnly: true, icon: '◈' },
  tech: { name: 'Emerald', description: 'Green and mint with fine circuit lines', icon: '◈' },
  minimalist: { name: 'Monochrome', description: 'Black, white, and restrained geometry', icon: '◈' },
  math: { name: 'Amber', description: 'Warm gold with precise geometric detail', icon: '◈' },
  stock: { name: 'Teal', description: 'Cyan and sea-green with a data-grid finish', icon: '◈' },
  glass: { name: 'Frost', description: 'Translucent blue with soft lavender accents', icon: '◈' },
};