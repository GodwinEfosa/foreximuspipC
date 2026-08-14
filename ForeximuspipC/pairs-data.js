/**
 * FOREXIMUS PIPS — Instrument metadata
 * -------------------------------------------------
 * Each entry defines what's needed to replicate MT5-style pip value math:
 *  - base / quote currency
 *  - pipSize: the price movement that equals "1 pip" for this instrument
 *  - contractSize: units per 1.0 lot
 *  - digits: typical broker quote precision (for display only)
 *  - type: 'forex' | 'metal' | 'crypto'
 *
 * Pip value logic (matches MT5):
 *   pipValueInQuoteCcy = (pipSize / price) * contractSize * price   [simplifies to pipSize * contractSize for most]
 *   Actually the standard formula used:
 *     pipValue (in quote currency) = pipSize * contractSize
 *   Then convert that into the account currency:
 *     - If quote currency === account currency        -> no conversion needed (static)
 *     - If base currency === account currency          -> divide by current price of the pair
 *     - Otherwise (neither side is account currency)    -> convert via the quote currency's
 *                                                          rate against the account currency
 */

const FOREX_MAJORS = ['EURUSD','GBPUSD','AUDUSD','NZDUSD','USDJPY','USDCHF','USDCAD'];

const PAIRS = [
  // ---- Majors ----
  { symbol: 'AUDUSD', base: 'AUD', quote: 'USD', type: 'forex' },
  { symbol: 'EURUSD', base: 'EUR', quote: 'USD', type: 'forex' },
  { symbol: 'GBPUSD', base: 'GBP', quote: 'USD', type: 'forex' },
  { symbol: 'NZDUSD', base: 'NZD', quote: 'USD', type: 'forex' },
  { symbol: 'USDCAD', base: 'USD', quote: 'CAD', type: 'forex' },
  { symbol: 'USDCHF', base: 'USD', quote: 'CHF', type: 'forex' },
  { symbol: 'USDJPY', base: 'USD', quote: 'JPY', type: 'forex' },

  // ---- Minors / Crosses ----
  { symbol: 'AUDCAD', base: 'AUD', quote: 'CAD', type: 'forex' },
  { symbol: 'AUDCHF', base: 'AUD', quote: 'CHF', type: 'forex' },
  { symbol: 'AUDJPY', base: 'AUD', quote: 'JPY', type: 'forex' },
  { symbol: 'AUDNZD', base: 'AUD', quote: 'NZD', type: 'forex' },
  { symbol: 'CADCHF', base: 'CAD', quote: 'CHF', type: 'forex' },
  { symbol: 'CADJPY', base: 'CAD', quote: 'JPY', type: 'forex' },
  { symbol: 'CHFJPY', base: 'CHF', quote: 'JPY', type: 'forex' },
  { symbol: 'EURAUD', base: 'EUR', quote: 'AUD', type: 'forex' },
  { symbol: 'EURCAD', base: 'EUR', quote: 'CAD', type: 'forex' },
  { symbol: 'EURCHF', base: 'EUR', quote: 'CHF', type: 'forex' },
  { symbol: 'EURGBP', base: 'EUR', quote: 'GBP', type: 'forex' },
  { symbol: 'EURJPY', base: 'EUR', quote: 'JPY', type: 'forex' },
  { symbol: 'EURNZD', base: 'EUR', quote: 'NZD', type: 'forex' },
  { symbol: 'GBPAUD', base: 'GBP', quote: 'AUD', type: 'forex' },
  { symbol: 'GBPCAD', base: 'GBP', quote: 'CAD', type: 'forex' },
  { symbol: 'GBPCHF', base: 'GBP', quote: 'CHF', type: 'forex' },
  { symbol: 'GBPJPY', base: 'GBP', quote: 'JPY', type: 'forex' },
  { symbol: 'GBPNZD', base: 'GBP', quote: 'NZD', type: 'forex' },
  { symbol: 'NZDCAD', base: 'NZD', quote: 'CAD', type: 'forex' },
  { symbol: 'NZDCHF', base: 'NZD', quote: 'CHF', type: 'forex' },
  { symbol: 'NZDJPY', base: 'NZD', quote: 'JPY', type: 'forex' },

  // ---- Exotics ----
  { symbol: 'EURCZK', base: 'EUR', quote: 'CZK', type: 'forex' },
  { symbol: 'EURHUF', base: 'EUR', quote: 'HUF', type: 'forex' },
  { symbol: 'EURNOK', base: 'EUR', quote: 'NOK', type: 'forex' },
  { symbol: 'EURPLN', base: 'EUR', quote: 'PLN', type: 'forex' },
  { symbol: 'EURSEK', base: 'EUR', quote: 'SEK', type: 'forex' },
  { symbol: 'EURTRY', base: 'EUR', quote: 'TRY', type: 'forex' },
  { symbol: 'EURZAR', base: 'EUR', quote: 'ZAR', type: 'forex' },
  { symbol: 'GBPTRY', base: 'GBP', quote: 'TRY', type: 'forex' },
  { symbol: 'GBPZAR', base: 'GBP', quote: 'ZAR', type: 'forex' },
  { symbol: 'USDCNH', base: 'USD', quote: 'CNH', type: 'forex' },
  { symbol: 'USDCZK', base: 'USD', quote: 'CZK', type: 'forex' },
  { symbol: 'USDDKK', base: 'USD', quote: 'DKK', type: 'forex' },
  { symbol: 'USDHKD', base: 'USD', quote: 'HKD', type: 'forex' },
  { symbol: 'USDHUF', base: 'USD', quote: 'HUF', type: 'forex' },
  { symbol: 'USDILS', base: 'USD', quote: 'ILS', type: 'forex' },
  { symbol: 'USDINR', base: 'USD', quote: 'INR', type: 'forex' },
  { symbol: 'USDMXN', base: 'USD', quote: 'MXN', type: 'forex' },
  { symbol: 'USDNOK', base: 'USD', quote: 'NOK', type: 'forex' },
  { symbol: 'USDPLN', base: 'USD', quote: 'PLN', type: 'forex' },
  { symbol: 'USDSEK', base: 'USD', quote: 'SEK', type: 'forex' },
  { symbol: 'USDSGD', base: 'USD', quote: 'SGD', type: 'forex' },
  { symbol: 'USDTHB', base: 'USD', quote: 'THB', type: 'forex' },
  { symbol: 'USDTRY', base: 'USD', quote: 'TRY', type: 'forex' },
  { symbol: 'USDZAR', base: 'USD', quote: 'ZAR', type: 'forex' },

  // ---- Metals (contractSize differs: 100 oz for Gold/Platinum/Palladium, 5000 oz for Silver — standard MT5 default) ----
  { symbol: 'XAUUSD', base: 'XAU', quote: 'USD', type: 'metal', contractSize: 100,  pipSize: 0.01, label: 'Gold' },
  { symbol: 'XAGUSD', base: 'XAG', quote: 'USD', type: 'metal', contractSize: 5000, pipSize: 0.001, label: 'Silver' },
  { symbol: 'XPTUSD', base: 'XPT', quote: 'USD', type: 'metal', contractSize: 100,  pipSize: 0.01, label: 'Platinum' },
  { symbol: 'XPDUSD', base: 'XPD', quote: 'USD', type: 'metal', contractSize: 100,  pipSize: 0.01, label: 'Palladium' },

  // ---- Crypto (contractSize = 1 coin per lot on most brokers) ----
  { symbol: 'BTCUSD', base: 'BTC', quote: 'USD', type: 'crypto', contractSize: 1, pipSize: 1, label: 'Bitcoin' },
  { symbol: 'ETHUSD', base: 'ETH', quote: 'USD', type: 'crypto', contractSize: 1, pipSize: 0.1, label: 'Ethereum' },
];

// Fill in defaults for standard forex pairs
PAIRS.forEach(p => {
  if (p.type === 'forex') {
    p.contractSize = 100000; // 1 standard lot
    p.pipSize = p.quote === 'JPY' ? 0.01 : 0.0001;
    p.digits = p.quote === 'JPY' ? 3 : 5;
  }
  if (p.type === 'metal' || p.type === 'crypto') {
    p.digits = p.type === 'crypto' ? 2 : 2;
  }
});

const ACCOUNT_CURRENCIES = ['USD','EUR','GBP','JPY','CAD','AUD','CHF','NZD'];

if (typeof module !== 'undefined') module.exports = { PAIRS, FOREX_MAJORS, ACCOUNT_CURRENCIES };
