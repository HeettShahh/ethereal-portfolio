const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': '*',
};

const GATEWAY_URL = 'https://connector-gateway.lovable.dev/udc_finnhub';
const ALLOWED = new Set(['AAPL','GOOGL','MSFT','AMZN','TSLA','NVDA','META','JPM','V','BRK.B','JNJ','WMT','XOM','KO','DIS']);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    const FINNHUB_KEY = Deno.env.get('UDC_FINNHUB_API_KEY');
    if (!LOVABLE_API_KEY || !FINNHUB_KEY) return json({ error: 'Market data is not configured' }, 500);

    const { symbols } = await req.json().catch(() => ({ symbols: null }));
    if (!Array.isArray(symbols) || symbols.length === 0 || symbols.length > 20 || !symbols.every((s) => typeof s === 'string' && ALLOWED.has(s))) {
      return json({ error: 'symbols must be supported tickers' }, 400);
    }

    const results = await Promise.all(symbols.map(async (symbol: string) => {
      const r = await fetch(`${GATEWAY_URL}/quote?symbol=${encodeURIComponent(symbol)}`, {
        headers: { Authorization: `Bearer ${LOVABLE_API_KEY}`, 'X-Connection-Api-Key': FINNHUB_KEY },
      });
      if (!r.ok) {
        const t = await r.text();
        console.error(`Quote failed ${symbol} [${r.status}]: ${t}`);
        return { symbol, error: r.status };
      }
      const q = await r.json();
      // Finnhub: c=current, d=change, dp=percent, h=high, l=low, o=open, pc=prev close, t=unix time
      if (!q || !q.c) return { symbol, error: 'no_data' };
      return { symbol, price: q.c, change: q.d, changePercent: q.dp, high: q.h, low: q.l, open: q.o, prevClose: q.pc, time: q.t };
    }));

    return json({ quotes: results, fetchedAt: Date.now() });
  } catch (e) {
    console.error('stock-quotes error', e);
    return json({ error: 'Unable to load quotes' }, 500);
  }
});
