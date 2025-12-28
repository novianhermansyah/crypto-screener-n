function isSafe(t) {
  return t.liquidity?.usd > 10000 && t.txns?.h1?.buys > t.txns?.h1?.sells;
}
module.exports = { isSafe };
