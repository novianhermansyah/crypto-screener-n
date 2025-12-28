const fs = require('fs');

function aiScore(t) {
  // Placeholder probabilistic score
  return Math.min(100, Math.round((t.score || 0) * 1.1));
}
module.exports = { aiScore };
