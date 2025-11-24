const { placeTrade, calculatePortfolio } = require("../services/tradeService");
/**
 * POST /api/trade/buy
 * body: { userId, symbol, price, quantity }
 */
exports.placeBuy = async (req, res) => {
  try {
    const { userId, symbol, price, quantity } = req.body || {};
    if (!userId || !symbol || !price || !quantity) {
      return res.status(400).json({ success: false, message: "Missing fields: userId, symbol, price, quantity" });
    }
    const t = placeTrade({ userId, symbol, side: "buy", price, quantity });
    return res.json({ success: true, trade: t });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Internal error" });
  }
};
/**
 * POST /api/trade/sell
 */
exports.placeSell = async (req, res) => {
  try {
    const { userId, symbol, price, quantity } = req.body || {};
    if (!userId || !symbol || !price || !quantity) {
      return res.status(400).json({ success: false, message: "Missing fields: userId, symbol, price, quantity" });
    }
    const t = placeTrade({ userId, symbol, side: "sell", price, quantity });
    return res.json({ success: true, trade: t });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Internal error" });
  }
};
/**
 * GET /api/trade/portfolio/:userId
 */
exports.getPortfolio = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) return res.status(400).json({ success: false, message: "Missing userId" });
    const portfolio = calculatePortfolio(userId);
    return res.json({ success: true, portfolio });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Internal error" });
  }
};
