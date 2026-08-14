/**
 * FOREXIMUS PIPS — Calculator Engine
 * -------------------------------------------------
 * Handles: pip distance, pip value, and $ amount for TP/SL,
 * with MT5-matching logic and a day-adjustable rate cache.
 */

const CACHE_KEY = 'foreximus_rate_cache';
const CACHE_DAYS_KEY = 'foreximus_cache_days';
const DEFAULT_CACHE_DAYS = 1; // adjustable by the user via settings

function getCacheDurationMs() {
  const days = parseFloat(localStorage.getItem(CACHE_DAYS_KEY)) || DEFAULT_CACHE_DAYS;
  return days * 24 * 60 * 60 * 1000;
}

function setCacheDurationDays(days) {
  localStorage.setItem(CACHE_DAYS_KEY, String(days));
}

function getCacheDurationDays() {
  return parseFloat(localStorage.getItem(CACHE_DAYS_KEY)) || DEFAULT_CACHE_DAYS;
}

function readCache() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
  } catch {
    return {};
  }
}

function writeCache(cache) {
  localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
}

/**
 * Fetch a live rate for an FX pair symbol (e.g. "USDJPY"), using a cached
 * value if it's still fresh (within the adjustable cache window).
 */
async function getRate(symbol) {
  const cache = readCache();
  const entry = cache[symbol];
  const maxAge = getCacheDurationMs();

  if (entry && (Date.now() - entry.timestamp) < maxAge) {
    return { price: entry.price, fromCache: true };
  }

  const res = await fetch(`/api/rate?pair=${symbol}`);
  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    throw new Error(detail.error || `Failed to fetch rate for ${symbol}`);
  }
  const data = await res.json();

  cache[symbol] = { price: data.price, timestamp: data.timestamp };
  writeCache(cache);

  return { price: data.price, fromCache: false };
}

/**
 * Find a direct or invertible rate between two currencies using the
 * pair list (tries CCY1CCY2 directly, then CCY2CCY1 inverted, then
 * routes through USD as a bridge currency).
 */
async function getConversionRate(fromCcy, toCcy, pairsIndex) {
  if (fromCcy === toCcy) return 1;

  const direct = `${fromCcy}${toCcy}`;
  const inverse = `${toCcy}${fromCcy}`;

  if (pairsIndex.has(direct)) {
    const { price } = await getRate(direct);
    return price;
  }
  if (pairsIndex.has(inverse)) {
    const { price } = await getRate(inverse);
    return 1 / price;
  }

  // Bridge through USD: fromCcy -> USD -> toCcy
  const fromUsdPair = pairsIndex.has(`${fromCcy}USD`) ? `${fromCcy}USD` : null;
  const usdFromPair = pairsIndex.has(`USD${fromCcy}`) ? `USD${fromCcy}` : null;
  const toUsdPair = pairsIndex.has(`${toCcy}USD`) ? `${toCcy}USD` : null;
  const usdToPair = pairsIndex.has(`USD${toCcy}`) ? `USD${toCcy}` : null;

  let fromInUsd;
  if (fromUsdPair) fromInUsd = (await getRate(fromUsdPair)).price;
  else if (usdFromPair) fromInUsd = 1 / (await getRate(usdFromPair)).price;
  else throw new Error(`No route to convert ${fromCcy} to USD`);

  let toInUsd;
  if (toUsdPair) toInUsd = (await getRate(toUsdPair)).price;
  else if (usdToPair) toInUsd = 1 / (await getRate(usdToPair)).price;
  else throw new Error(`No route to convert ${toCcy} to USD`);

  // fromCcy -> USD -> toCcy
  return fromInUsd / toInUsd;
}

/**
 * Main calculation entrypoint.
 * @param {Object} opts
 *  - pairSymbol: e.g. "USDJPY"
 *  - accountCurrency: e.g. "USD"
 *  - lotSize: number
 *  - entryPrice, slPrice, tpPrice: numbers (tpPrice/slPrice optional)
 *  - direction: "BUY" | "SELL"
 */
async function calculate({ pairSymbol, accountCurrency, lotSize, entryPrice, slPrice, tpPrice, direction, pairsList }) {
  const pairsIndex = new Map(pairsList.map(p => [p.symbol, p]));
  const instrument = pairsIndex.get(pairSymbol);
  if (!instrument) throw new Error(`Unknown instrument: ${pairSymbol}`);

  const { base, quote, pipSize, contractSize } = instrument;

  // 1. Pip value in quote currency (per 1.0 lot)
  const pipValueQuoteCcy = pipSize * contractSize;

  // 2. Convert pip value into account currency
  let pipValueAccountCcy;
  if (quote === accountCurrency) {
    // Static case — no conversion needed (e.g. GBPUSD on a USD account)
    pipValueAccountCcy = pipValueQuoteCcy;
  } else if (base === accountCurrency) {
    // Divide by current price (e.g. USDJPY pip value in USD)
    if (!entryPrice) throw new Error('Entry price required for this pair/account currency combination');
    pipValueAccountCcy = pipValueQuoteCcy / entryPrice;
  } else {
    // Full conversion needed via live rate
    const rate = await getConversionRate(quote, accountCurrency, pairsIndex);
    pipValueAccountCcy = pipValueQuoteCcy * rate;
  }

  // Scale by lot size
  const pipValuePerLot = pipValueAccountCcy * lotSize;

  const result = {
    pipValuePerLot,
    pipSize,
    takeProfit: null,
    stopLoss: null,
  };

  const isBuy = direction === 'BUY';

  if (tpPrice && entryPrice) {
    const diff = isBuy ? (tpPrice - entryPrice) : (entryPrice - tpPrice);
    const pips = diff / pipSize;
    result.takeProfit = {
      pips: Math.round(pips * 10) / 10,
      amount: pips * pipValuePerLot,
    };
  }

  if (slPrice && entryPrice) {
    const diff = isBuy ? (entryPrice - slPrice) : (slPrice - entryPrice);
    const pips = diff / pipSize;
    result.stopLoss = {
      pips: Math.round(pips * 10) / 10,
      amount: pips * pipValuePerLot,
    };
  }

  return result;
}

if (typeof module !== 'undefined') {
  module.exports = { calculate, getRate, getConversionRate, setCacheDurationDays, getCacheDurationDays };
}
