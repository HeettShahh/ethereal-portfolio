import { createContext, useCallback, useContext, useReducer, type ReactNode } from 'react';

export type Panel = 'assistant' | 'terminal';
type PanelAction = { type: 'open' | 'toggle' | 'close'; panel: Panel };

export function panelReducer(active: Panel | null, action: PanelAction): Panel | null {
  if (action.type === 'close') return active === action.panel ? null : active;
  if (action.type === 'toggle' && active === action.panel) return null;
  return action.panel;
}

const PanelContext = createContext<{
  activePanel: Panel | null;
  openPanel: (panel: Panel) => void;
  closePanel: (panel: Panel) => void;
  togglePanel: (panel: Panel) => void;
} | null>(null);

export function PanelProvider({ children }: { children: ReactNode }) {
  const [activePanel, dispatch] = useReducer(panelReducer, null);
  const openPanel = useCallback((panel: Panel) => dispatch({ type: 'open', panel }), []);
  const closePanel = useCallback((panel: Panel) => dispatch({ type: 'close', panel }), []);
  const togglePanel = useCallback((panel: Panel) => dispatch({ type: 'toggle', panel }), []);
  return <PanelContext.Provider value={{ activePanel, openPanel, closePanel, togglePanel }}>{children}</PanelContext.Provider>;
}

export function usePanel() {
  const context = useContext(PanelContext);
  if (!context) throw new Error('usePanel must be used within PanelProvider');
  return context;
}