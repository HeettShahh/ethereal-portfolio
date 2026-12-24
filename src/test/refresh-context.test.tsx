import { useContext } from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { refreshContext } from '@/lib/refresh-context';

afterEach(cleanup);

describe('preview refresh context identity', () => {
  it.each(['portfolioPanelContext', 'portfolioTerminalContext'])('keeps %s consumers connected to an already mounted provider', key => {
    const hotData = {};
    const beforeRefresh = refreshContext<string | null>(key, null, hotData);
    const afterRefresh = refreshContext<string | null>(key, null, hotData);
    function RefreshedConsumer() {
      const value = useContext(afterRefresh);
      if (value === null) throw new Error('Provider disconnected');
      return <span>{value}</span>;
    }
    render(<beforeRefresh.Provider value="Provider remains connected"><RefreshedConsumer /></beforeRefresh.Provider>);
    expect(screen.getByText('Provider remains connected')).toBeInTheDocument();
    expect(afterRefresh).toBe(beforeRefresh);
  });

  it('creates isolated contexts outside preview refresh', () => {
    expect(refreshContext('panel', null)).not.toBe(refreshContext('panel', null));
  });

  it('does not reuse one tool’s context for another', () => {
    const hotData = {};
    expect(refreshContext('panel', null, hotData)).not.toBe(refreshContext('terminal', null, hotData));
  });
});