const Database = require('better-sqlite3');
const db = new Database('tokens.db');

db.prepare(`
CREATE TABLE IF NOT EXISTS tokens (
  address TEXT PRIMARY KEY,
  symbol TEXT,
  score INTEGER,
  ts INTEGER
)`).run();

function save(t) {
  db.prepare(`INSERT OR REPLACE INTO tokens VALUES (?,?,?,?)`)
    .run(t.address, t.symbol, t.score, Date.now());
}

function latest(limit=50) {
  return db.prepare(`SELECT * FROM tokens ORDER BY ts DESC LIMIT ?`).all(limit);
}

module.exports = { save, latest };
