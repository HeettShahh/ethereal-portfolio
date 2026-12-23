import { describe, expect, it } from 'vitest';
import { panelReducer } from '@/contexts/PanelContext';

describe('exclusive assistant and terminal panels', () => {
  it('opening the assistant replaces an open terminal', () => {
    expect(panelReducer('terminal', { type: 'open', panel: 'assistant' })).toBe('assistant');
  });
  it('opening the terminal replaces an open assistant, including toggle actions', () => {
    expect(panelReducer('assistant', { type: 'toggle', panel: 'terminal' })).toBe('terminal');
  });
  it('closing one panel cannot close the other', () => {
    expect(panelReducer('assistant', { type: 'close', panel: 'terminal' })).toBe('assistant');
  });
  it('toggling the active panel closes it', () => {
    expect(panelReducer('terminal', { type: 'toggle', panel: 'terminal' })).toBeNull();
  });
});