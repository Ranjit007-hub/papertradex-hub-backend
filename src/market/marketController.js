const marketService = require("../services/marketService");
/**
 * GET /api/market/price/:symbol
 * - symbol: stock symbol or index (e.g., RELIANCE, TATAMOTORS, NIFTY, BANKNIFTY)
 */
exports.getPrice = async (req, res) => {
  try {
    const { symbol } = req.params;
    if (!symbol) return res.status(400).json({ success: false, message: "Missing symbol" });
    const data = await marketService.getQuote(symbol);
    return res.json({ success: true, symbol, data });
  } catch (err) {
    console.error("getPrice error:", err.message || err);
    return res.status(500).json({ success: false, message: "Market fetch error" });
  }
};
/**
 * GET /api/market/option-chain/:symbol
 * - symbol should be index like NIFTY or BANKNIFTY
 */
exports.getOptionChain = async (req, res) => {
  try {
    const { symbol } = req.params;
    if (!symbol) return res.status(400).json({ success: false, message: "Missing symbol" });
    const data = await marketService.getOptionChainIndex(symbol);
    return res.json({ success: true, symbol, data });
  } catch (err) {
    console.error("getOptionChain error:", err.message || err);
    return res.status(500).json({ success: false, message: "Option chain fetch error" });
  }
};
/**
 * GET /api/market/derivative/:symbol
 * - symbol: equity futures symbol
 */
exports.getDerivative = async (req, res) => {
  try {
    const { symbol } = req.params;
    if (!symbol) return res.status(400).json({ success: false, message: "Missing symbol" });
    const data = await marketService.getDerivativeQuote(symbol);
    return res.json({ success: true, symbol, data });
  } catch (err) {
    console.error("getDerivative error:", err.message || err);
    return res.status(500).json({ success: false, message: "Derivative fetch error" });
  }
};
