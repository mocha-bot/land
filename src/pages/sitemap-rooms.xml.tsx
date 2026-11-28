import type { GetServerSideProps } from 'next';

import { SITE_URL } from '@/config/seo';
import fallbackSlugs from '@/data/roomSlugs.json';
import { serverApiHeaders } from '@/lib/serverApi';
import { searchRoom } from '@/modules/room/roomService';

const PAGE_SIZE = 100;
const MAX_PAGES = 50;

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function listRoomSlugs(): Promise<string[]> {
  const slugs: string[] = [];

  for (let page = 1; page <= MAX_PAGES; page += 1) {
    // eslint-disable-next-line no-await-in-loop
    const { rooms, pagination } = await searchRoom(
      { page, limit: PAGE_SIZE },
      serverApiHeaders(),
    );
    rooms.forEach((room) => {
      if (room.slug) {
        slugs.push(room.slug);
      }
    });

    const last = pagination?.last ?? page;
    if (rooms.length < PAGE_SIZE || page >= last) {
      break;
    }
  }

  return slugs;
}

/** Public room pages, generated from the room search API. */
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  let slugs: string[] = [];
  try {
    slugs = await listRoomSlugs();
  } catch {
    slugs = [];
  }
  if (slugs.length === 0) {
    // API not reachable from the server: use the committed snapshot
    // (refresh with `npm run seo:room-slugs`).
    slugs = fallbackSlugs as string[];
  }

  const urls = slugs
    .map(
      (slug) =>
        `  <url><loc>${escapeXml(
          `${SITE_URL}/room/${encodeURIComponent(slug)}`,
        )}</loc><changefreq>weekly</changefreq><priority>0.6</priority></url>`,
    )
    .join('\n');

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=3600, stale-while-revalidate=86400',
  );
  res.write(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  res.end();

  return { props: {} };
};

export default function RoomsSitemap() {
  return null;
}
