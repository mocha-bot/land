// TEMPORARY: checks whether server-side API calls get past Cloudflare.
// Reports only whether the token is set, never its value. Remove after use.
import type { NextApiRequest, NextApiResponse } from 'next';

import { publicRuntimeConfig } from '@/config/runtime';
import { serverApiHeaders } from '@/lib/serverApi';

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse,
) {
  const headers = serverApiHeaders();
  try {
    const r = await fetch(
      `${publicRuntimeConfig.apiBaseUrl}/api/v1/room/search`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ limit: 1, page: 1 }),
      },
    );
    const text = await r.text();
    res.status(200).json({
      tokenSet: Object.keys(headers).length > 0,
      tokenLength: (process.env.API_SSR_TOKEN || '').length,
      status: r.status,
      cfRay: r.headers.get('cf-ray'),
      cfMitigated: r.headers.get('cf-mitigated'),
      body: text.slice(0, 80),
    });
  } catch (e) {
    res.status(200).json({ error: String(e).slice(0, 200) });
  }
}
