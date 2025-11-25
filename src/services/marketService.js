const axios = require("axios");
const NodeCache = require("node-cache");
// cache in seconds
const cache = new NodeCache({ stdTTL: 5, checkperiod: 10 });
/**
 * Helper to call NSE endpoints with browser-like headers
 * symbol examples: RELIANCE, TATAMOTORS, NIFTY, BANKNIFTY
 */
async function fetchNSE(path, params = {}) {
  const base = "https://www.nseindia.com";
  const url = base + path;
  // simple cache key
  const cacheKey = url + JSON.stringify(params);
  const cached = cache.get(cacheKey);
  if (cached) return cached;
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36",
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "en-US,en;q=0.9",
    Referer: "https://www.nseindia.com/",
    // some endpoints require these two too
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin"
  };
  // try once; for stability, attempt a fallback retry on 403/429
  try {
    const res = await axios.get(url, { headers, params, timeout: 10000 });
    cache.set(cacheKey, res.data);
    return res.data;
  } catch (err) {
    // if blocked, try a single retry after short delay (helps sometimes)
    if (err.response && (err.response.status === 403 || err.response.status === 429)) {
      await new Promise(r => setTimeout(r, 800));
      const res2 = await axios.get(url, { headers, params, timeout: 10000 });
      cache.set(cacheKey, res2.data);
      return res2.data;
    }
    throw err;
  }
}
// Public helpers
async function getQuote(symbol) {
  // Example endpoint: /api/quote-equity?symbol=RELIANCE
  const path = `/api/quote-equity?symbol=${encodeURIComponent(symbol)}`;
  return await fetchNSE(path);
}
async function getOptionChainIndex(symbol) {
  // Example: /api/option-chain-indices?symbol=NIFTY or BANKNIFTY
  const path = `/api/option-chain-indices?symbol=${encodeURIComponent(symbol)}`;
  return await fetchNSE(path);
}
async function getDerivativeQuote(symbol) {
  // for futures/derivatives: /api/quote-derivative?symbol=RELIANCE
  const path = `/api/quote-derivative?symbol=${encodeURIComponent(symbol)}`;
  return await fetchNSE(path);
}
module.exports = {
  getQuote,
  getOptionChainIndex,
  getDerivativeQuote,
  // expose cache for debug if needed
  _cache: cache
};
