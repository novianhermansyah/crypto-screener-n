const { Telegraf } = require('telegraf');

function initBot(scanner) {
  const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

  bot.start(ctx => ctx.reply("🤖 Screener aktif"));
  bot.command("top", async ctx => {
    const t = await scanner.top();
    ctx.reply(t.map(x => `${x.symbol} (${x.score})`).join("\n") || "Kosong");
  });

  bot.launch();
  return bot;
}
module.exports = { initBot };
