// Стена пожеланий. Хранилище: Upstash Redis (переменные KV_REST_API_URL и KV_REST_API_TOKEN).
const { censor } = require('../lib/censor.js');

async function redis(...command) {
  const { KV_REST_API_URL: url, KV_REST_API_TOKEN: token } = process.env;
  if (!url || !token) throw new Error('storage is not set');
  const r = await fetch(url, { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: JSON.stringify(command) });
  if (!r.ok) throw new Error('storage ' + r.status);
  return (await r.json()).result;
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://happynewyear.kokonaihub.com');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  try {
    if (req.method === 'GET') {
      const list = await redis('LRANGE', 'wishes', 0, 49);
      return res.status(200).json({ wishes: list.map(v => JSON.parse(v)) });
    }
    if (req.method !== 'POST') return res.status(405).end();
    const { wish, error } = censor.check(req.body || {});
    if (error) return res.status(400).json({ error });
    const key = 'limit:' + String(req.headers['x-forwarded-for'] || '').split(',')[0];
    const sent = await redis('INCR', key);
    if (sent === 1) await redis('EXPIRE', key, 600);
    if (sent > 5) return res.status(429).json({ error: 'Too many wishes at once. Try again in a few minutes.' });
    await redis('LPUSH', 'wishes', JSON.stringify(wish));
    await redis('LTRIM', 'wishes', 0, 499);
    res.status(200).json({ wish });
  } catch (e) {
    console.error(e.message);
    res.status(502).json({ error: 'Wishes are unavailable right now.' });
  }
};
