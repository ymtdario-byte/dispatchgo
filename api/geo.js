// Intermediario para las sugerencias de dirección (evita el bloqueo del navegador)
export default async function handler(req, res) {
  const qs = new URLSearchParams(req.query).toString();
  try {
    const r = await fetch('https://photon.komoot.io/api/?' + qs, { headers: { 'User-Agent': 'DispatchGo/1.0' } });
    const data = await r.json();
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate');
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ features: [] });
  }
}
