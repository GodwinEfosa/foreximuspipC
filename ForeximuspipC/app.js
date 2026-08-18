(function () {
  const accountCurrencySelect = document.getElementById('accountCurrency');
  const forexPairSelect = document.getElementById('forexPair');
  const lotSizeInput = document.getElementById('lotSize');
  const entryPriceInput = document.getElementById('entryPrice');
  const slPriceInput = document.getElementById('slPrice');
  const tpPriceInput = document.getElementById('tpPrice');
  const btnBuy = document.getElementById('btnBuy');
  const btnSell = document.getElementById('btnSell');
  const btnCalculate = document.getElementById('btnCalculate');
  const btnLabel = btnCalculate.querySelector('.btn-label');
  const btnSpinner = btnCalculate.querySelector('.btn-spinner');
  const errorMsg = document.getElementById('errorMsg');

  const tpPipsEl = document.getElementById('tpPips');
  const tpAmountEl = document.getElementById('tpAmount');
  const slPipsEl = document.getElementById('slPips');
  const slAmountEl = document.getElementById('slAmount');

  let direction = 'BUY';

  // --- Keep last focused input, refocus it when returning to the app ---
  let lastActiveInput = null;
  [lotSizeInput, entryPriceInput, slPriceInput, tpPriceInput].forEach(el => {
    el.addEventListener('focus', () => { lastActiveInput = el; });
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && lastActiveInput) {
      lastActiveInput.focus();
    }
  });

  // --- Populate dropdowns ---
  ACCOUNT_CURRENCIES.forEach(ccy => {
    const opt = document.createElement('option');
    opt.value = ccy;
    opt.textContent = ccy;
    if (ccy === 'USD') opt.selected = true;
    accountCurrencySelect.appendChild(opt);
  });

  PAIRS.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.symbol;
    opt.textContent = p.label ? `${p.symbol} (${p.label})` : p.symbol;
    if (p.symbol === 'AUDCAD') opt.selected = true;
    forexPairSelect.appendChild(opt);
  });

  // --- Direction toggle ---
  function setDirection(dir) {
    direction = dir;
    btnBuy.classList.toggle('active', dir === 'BUY');
    btnSell.classList.toggle('active', dir === 'SELL');
    btnBuy.setAttribute('aria-selected', dir === 'BUY');
    btnSell.setAttribute('aria-selected', dir === 'SELL');
  }
  btnBuy.addEventListener('click', () => setDirection('BUY'));
  btnSell.addEventListener('click', () => setDirection('SELL'));

  // --- Helpers ---
  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.hidden = false;
  }
  function clearError() {
    errorMsg.hidden = true;
    errorMsg.textContent = '';
  }
  function fmtAmount(n) {
    const sign = n < 0 ? '-' : '';
    return `${sign}$${Math.abs(n).toFixed(2)}`;
  }
  function fmtPips(n) {
    return (n < 0 ? '' : '') + n.toFixed(1).replace(/\.0$/, '');
  }

  function setLoading(loading) {
    btnCalculate.disabled = loading;
    btnSpinner.hidden = !loading;
    btnLabel.textContent = loading ? 'CALCULATING…' : 'CALCULATE';
  }

  // --- Calculate ---
  async function runCalculation() {
    clearError();

    const pairSymbol = forexPairSelect.value;
    const accountCurrency = accountCurrencySelect.value;
    const lotSize = parseFloat(lotSizeInput.value);
    const entryPrice = parseFloat(entryPriceInput.value);
    const slPrice = parseFloat(slPriceInput.value);
    const tpPrice = parseFloat(tpPriceInput.value);

    if (!lotSize || lotSize <= 0) {
      showError('Enter a valid lot size.');
      return;
    }
    if (!entryPrice || entryPrice <= 0) {
      showError('Enter an entry price to calculate pips and amounts.');
      return;
    }
    if (!slPrice && !tpPrice) {
      showError('Enter at least an SL or TP price.');
      return;
    }

    setLoading(true);
    try {
      const result = await calculate({
        pairSymbol,
        accountCurrency,
        lotSize,
        entryPrice,
        slPrice: slPrice || null,
        tpPrice: tpPrice || null,
        direction,
        pairsList: PAIRS,
      });

      if (result.takeProfit) {
        tpPipsEl.textContent = fmtPips(result.takeProfit.pips);
        tpAmountEl.textContent = fmtAmount(result.takeProfit.amount);
      } else {
        tpPipsEl.textContent = '0';
        tpAmountEl.textContent = '$0';
      }

      if (result.stopLoss) {
        slPipsEl.textContent = fmtPips(result.stopLoss.pips);
        slAmountEl.textContent = fmtAmount(result.stopLoss.amount);
      } else {
        slPipsEl.textContent = '0';
        slAmountEl.textContent = '$0';
      }
    } catch (err) {
      console.error(err);
      showError(err.message || 'Something went wrong calculating this pair.');
    } finally {
      setLoading(false);
    }
  }

  btnCalculate.addEventListener('click', runCalculation);

  // --- Register service worker ---
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();