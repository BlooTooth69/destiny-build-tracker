export default async function handler(req, res) {
  const dimUrl = String(req.query.url || '').trim();
  const match = dimUrl.match(/dim\.gg\/([a-z0-9]+)/i);
  if (!match) {
    return res.status(400).json({ error: 'Invalid dim.gg URL' });
  }

  const shareId = match[1];
  const endpoints = [
    `https://api.destinyitemmanager.com/loadout_share?shareId=${encodeURIComponent(shareId)}`,
    `https://api.destinyitemmanager.com/loadouts/${encodeURIComponent(shareId)}`
  ];

  for (const endpoint of endpoints) {
    try {
      const upstream = await fetch(endpoint, {
        headers: {
          Accept: 'application/json',
          'User-Agent': 'Destiny2VanguardTracker/1.0'
        }
      });
      if (upstream.ok) {
        const data = await upstream.json();
        return res.status(200).json(data);
      }
    } catch (_) {}
  }

  return res.status(502).json({ error: 'Could not fetch DIM shared loadout' });
}
