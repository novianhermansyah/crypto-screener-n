const axios = require('axios');
const API = "https://api.dexscreener.com/token-profiles/latest/v1";

async function getLatest() {
  const { data } = await axios.get(API);
  return data.tokens || [];
}
module.exports = { getLatest };
