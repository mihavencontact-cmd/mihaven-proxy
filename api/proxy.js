// api/proxy.js
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');

  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const path = req.query.path || '';
  const url = `https://api.hostaway.com/v1${path}`;

  const headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
  if (req.headers.authorization) headers['Authorization'] = req.headers.authorization;

  const options = { method: req.method, headers };
  if (req.method === 'POST' && req.body) {
    const params = new URLSearchParams(req.body);
    options.body = params.toString();
  }

  const response = await fetch(url, options);
  const data = await response.json();
  res.status(response.status).json(data);
}
