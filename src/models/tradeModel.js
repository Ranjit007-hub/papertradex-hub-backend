/**
 * Simple in-memory trade store
 * trade = { id, userId, symbol, side: "buy"|"sell", price, quantity, timestamp }
 */
const trades = [];
function addTrade(trade) {
  trades.push(trade);
  return trade;
}
function getTradesByUser(userId) {
  return trades.filter(t => t.userId === userId);
}
module.exports = { addTrade, getTradesByUser };
