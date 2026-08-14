/**
 * /api/rate?pair=USDJPY
 * -------------------------------------------------
 * Serverless proxy to Twelve Data. Keeps the API key server-side only.
 * Returns: { symbol, price, timestamp }
 *
 * Set TWELVE_DATA_API_KEY in your Vercel project's Environment Variables
 * (Project Settings -> Environment Variables). Never commit the key to git.
 */

module.exports = async function handler(req, res) {
  const { pair } = req.query;

  if (!pair || typeof pair !== 'string') {
    return res.status(400).json({ error: 'Missing pair parameter' });
  }

  const apiKey = process.env.TWELVE_DATA_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server not configured: missing TWELVE_DATA_API_KEY' });
  }

  // Twelve Data expects "EUR/USD" style symbols for FX/metals, "BTC/USD" for crypto
  const clean = pair.toUpperCase().trim();
  const formatted = clean.length === 6
    ? `${clean.slice(0, 3)}/${clean.slice(3)}`
    : clean; // fallback for anything already formatted

  try {
    const url = `https://api.twelvedata.com/price?symbol=${encodeURIComponent(formatted)}&apikey=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.price) {
      return res.status(502).json({ error: 'No price returned', detail: data });
    }

    // Cache at the edge for 60s to reduce duplicate upstream calls across users
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');

    return res.status(200).json({
      symbol: clean,
      price: parseFloat(data.price),
      timestamp: Date.now(),
    });
  } catch (err) {
    return res.status(502).json({ error: 'Upstream fetch failed', detail: String(err) });
  }
}
