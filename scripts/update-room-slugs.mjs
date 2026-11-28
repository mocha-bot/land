// Refresh src/data/roomSlugs.json, the fallback list for /sitemap-rooms.xml
// used when the API is not reachable from the server runtime.
// Usage: npm run seo:room-slugs
import { writeFileSync } from 'node:fs';

const API = process.env.API_BASE_URL || 'https://api.mocha-bot.xyz';
const slugs = [];

for (let page = 1; page <= 50; page += 1) {
  const res = await fetch(`${API}/api/v1/room/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page, limit: 100 }),
  });
  if (!res.ok) {
    throw new Error(`room search failed: HTTP ${res.status}`);
  }
  const json = await res.json();
  const rooms = json.data ?? [];
  rooms.forEach((room) => room.slug && slugs.push(room.slug));
  const last = json.metadata?.pagination?.last ?? page;
  if (rooms.length < 100 || page >= last) {
    break;
  }
}

writeFileSync(
  new URL('../src/data/roomSlugs.json', import.meta.url),
  `${JSON.stringify(slugs, null, 2)}\n`,
);
console.log(`wrote ${slugs.length} room slugs`);
