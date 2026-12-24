import { createContext, type Context } from 'react';

// Keep providers and consumers on the same context during a partial preview refresh.
// This stores only the context identity, never user data or panel state.
export function refreshContext<T>(key: string, defaultValue: T, hotData?: Record<string, unknown>): Context<T> {
  const existing = hotData?.[key] as Context<T> | undefined;
  if (existing) return existing;
  const context = createContext(defaultValue);
  if (hotData) hotData[key] = context;
  return context;
}