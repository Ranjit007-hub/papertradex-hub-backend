const { addTrade, getTradesByUser } = require("../models/tradeModel");
const { v4: uuidv4 } = require("uuid");
/**
 * placeTrade: create and store a trade
 * type: "buy" or "sell"
 */
function placeTrade({ userId, symbol, side, price, quantity }) {
  const trade = {
    id: uuidv4(),
    userId,
    symbol,
    side,
    price: Number(price),
    quantity: Number(quantity),
    timestamp: Date.now()
  };
  addTrade(trade);
  return trade;
}
/**
 * calculatePortfolio: from trades compute positions & unrealized P/L (simple)
 * - positions: aggregated quantity per symbol (buy +, sell -)
 * - virtualBalance: starting balance (100000) adjust realized P/L from sells (simple)
 *
 * Note: This is a simplified calculation for demo purposes.
 */
function calculatePortfolio(userId) {
  const trades = getTradesByUser(userId);
  const positions = {}; // symbol -> { quantity, avgPrice }
  let virtualBalance = 100000; // starting demo balance
  // build positions
  for (const t of trades) {
    const s = t.symbol;
    if (!positions[s]) positions[s] = { quantity: 0, avgPrice: 0 };
    const pos = positions[s];
    if (t.side === "buy") {
      // weighted average
      const totalCost = pos.avgPrice * pos.quantity + t.price * t.quantity;
      pos.quantity += t.quantity;
      pos.avgPrice = pos.quantity ? totalCost / pos.quantity : 0;
    } else if (t.side === "sell") {
      // reduce position quantity and realize simple P/L
      const realizedQty = Math.min(pos.quantity, t.quantity);
      const realizedPL = realizedQty * (t.price - pos.avgPrice);
      virtualBalance += realizedPL;
      pos.quantity -= realizedQty;
      // if selling more than holding, treat extra as short (demo: allow negative qty)
      if (t.quantity > realizedQty) {
        pos.quantity -= (t.quantity - realizedQty);
      }
      // keep avgPrice as-is for remaining quantity
    }
  }
  // format positions array
  const positionsArr = Object.entries(positions).map(([symbol, data]) => ({
    symbol,
    quantity: Number(data.quantity.toFixed(8)),
    avgPrice: Number((data.avgPrice || 0).toFixed(8))
  }));
  return { virtualBalance: Number(virtualBalance.toFixed(2)), positions: positionsArr, trades };
}
module.exports = { placeTrade, calculatePortfolio };
