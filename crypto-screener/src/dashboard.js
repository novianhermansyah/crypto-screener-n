const express = require('express');
const { latest } = require('./db');

function startDashboard() {
  const app = express();
  app.get('/tokens', (_, res) => res.json(latest()));
  app.listen(8080, () => console.log("Dashboard :8080"));
}
module.exports = { startDashboard };
