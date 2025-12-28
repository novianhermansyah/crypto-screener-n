require('dotenv').config();
const cron = require('node-cron');
const { getLatest } = require('./dex');
const { isSafe } = require('./filters');
const { score } = require('./scorer');
const { aiScore } = require('./ai');
const db = require('./db');
const { initBot } = require('./telegram');
const { startDashboard } = require('./dashboard');

class Scanner {
  async scan() {
    const tokens = await getLatest();
    return tokens.map(t => {
      if (!isSafe(t)) return null;
      t.score = aiScore({ ...t, score: score(t) });
      db.save(t);
      return t;
    }).filter(Boolean).filter(t => t.score >= 70);
  }
  async top() { return db.latest(10); }
}

const scanner = new Scanner();
const bot = initBot(scanner);
startDashboard();

cron.schedule('*/5 * * * *', async () => {
  const res = await scanner.scan();
  for (const t of res) {
    await bot.telegram.sendMessage(
      process.env.TELEGRAM_CHAT_ID,
      `🚀 ${t.symbol} Score:${t.score}\n${t.url}`
    );
  }
});
