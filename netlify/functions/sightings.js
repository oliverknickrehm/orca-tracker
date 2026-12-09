// Proxy so the browser can read Acartia even if it blocks cross-site requests
exports.handler = async () => {
  const r = await fetch('https://acartia.io/api/v1/sightings/current');
  return { statusCode: r.status,
    headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=60' },
    body: await r.text() };
};
