// TEMPORARY: reports whether the room search API is reachable from the
// server runtime. Remove after diagnosing.
import type { NextApiRequest, NextApiResponse } from 'next';
import getConfig from 'next/config';

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse,
) {
  const { publicRuntimeConfig } = getConfig();
  const url = `${publicRuntimeConfig.apiBaseUrl}/api/v1/room/search`;
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ limit: 1, page: 1 }),
    });
    const text = await r.text();
    res.status(200).json({
      url,
      status: r.status,
      contentType: r.headers.get('content-type'),
      server: r.headers.get('server'),
      body: text.slice(0, 160),
    });
  } catch (e) {
    res.status(200).json({ url, error: String(e).slice(0, 200) });
  }
}
