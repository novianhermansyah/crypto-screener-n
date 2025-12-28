function score(t) {
  let s = 0;
  if (t.liquidity?.usd > 50000) s += 30;
  if (t.volume?.h24 > 100000) s += 20;
  if (t.ageHours < 24) s += 20;
  if (t.priceChange?.h1 > 5) s += 15;
  if (t.txns?.h1?.buys > t.txns?.h1?.sells) s += 15;
  return s;
}
module.exports = { score };
