import type { GetStaticPropsContext } from 'next';
import { i18n, useTranslation } from 'next-i18next/pages';
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';
import { generateNextSeo } from 'next-seo/pages';
import Head from 'next/head';
import { useRouter } from 'next/router';

import { NotFoundUI } from '@/components/ErrorPages/NotFoundUI';
import { ServerErrorUI } from '@/components/ErrorPages/ServerErrorUI';
import {
  buildCanonical,
  buildLanguageAlternates,
  ogLocaleFor,
  SITE_URL,
} from '@/config/seo';
import { breadcrumbJsonLd, jsonLdScriptProps } from '@/config/structuredData';
import { serverApiHeaders } from '@/lib/serverApi';
import { RoomDetailContainer } from '@/modules/room/detail/RoomDetailContainer';
import { RoomDetailSkeleton } from '@/modules/room/RoomDetailSkeleton';
import type { Room } from '@/modules/room/roomEntity';
import { useSearchRoomQuery } from '@/modules/room/roomHook';
import { searchRoom } from '@/modules/room/roomService';

type RoomPageProps = {
  // Rendered on the server so crawlers get the real page; null only when the
  // API was unreachable at render time, in which case the browser fetches it.
  room: Room | null;
};

export default function Index({ room: serverRoom }: RoomPageProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const { slug } = router.query;

  const { data, isLoading, error } = useSearchRoomQuery(
    { slug: slug as string, bypassCf: false },
    { enabled: !!slug && !serverRoom },
  );

  const room = serverRoom ?? data?.rooms?.[0] ?? null;

  if (!room && isLoading) {
    return (
      <>
        <Head>
          {/* No noindex here: when the server could not reach the API this is
              the HTML crawlers get, and Googlebot renders the real room. */}
          {generateNextSeo({ title: 'Discord community room' })}
        </Head>
        <RoomDetailSkeleton />
      </>
    );
  }

  // Handle errors
  if (!room && error) {
    type ApiError = {
      response?: { status: number };
      status?: number;
      message?: string;
    };
    // Check if it's a 404 error (room not found)
    const isNotFoundError =
      (error as ApiError)?.response?.status === 404 ||
      (error as ApiError)?.status === 404 ||
      (error as ApiError)?.message?.toLowerCase().includes('not found');

    if (isNotFoundError) {
      return (
        <>
          <Head>
            {generateNextSeo({
              title: 'Room Not Found',
              noindex: true,
              nofollow: true,
            })}
          </Head>
          <NotFoundUI
            title={t('common:not_found.title')}
            descriptions={t('common:not_found.descriptions', {
              returnObjects: true,
            })}
            pageTitle='Mocha Bot - Room Not Found'
          />
        </>
      );
    }

    // For other errors, show 500 page
    return (
      <>
        <Head>
          {generateNextSeo({
            title: 'Error',
            noindex: true,
            nofollow: true,
          })}
        </Head>
        <ServerErrorUI
          title={t('common:server_error.title', { defaultValue: '500' })}
          descriptions={t('common:server_error.descriptions', {
            returnObjects: true,
            defaultValue: [
              'Oops! Something went wrong on our end.',
              'Our engineers have been notified and are working to fix this.',
              'Please try again in a few minutes.',
            ],
          })}
          pageTitle='Mocha Bot - Error'
        />
      </>
    );
  }

  // Handle case where data is loaded but no room found
  if (!room) {
    return (
      <>
        <Head>
          {generateNextSeo({
            title: 'Room Not Found',
            noindex: true,
            nofollow: true,
          })}
        </Head>
        <NotFoundUI
          title={t('common:not_found.title')}
          descriptions={t('common:not_found.descriptions', {
            returnObjects: true,
          })}
          pageTitle='Mocha Bot - Room Not Found'
        />
      </>
    );
  }

  const path = `/room/${room.slug}`;
  const canonical = buildCanonical(path, router.locale);
  const description =
    room.description?.trim() ||
    `Join ${room.name} on Mocha, a cross-server Discord community room.`;

  return (
    <>
      <Head>
        {generateNextSeo({
          title: room.name,
          description,
          canonical,
          languageAlternates: buildLanguageAlternates(path),
          openGraph: {
            type: 'article',
            url: canonical,
            locale: ogLocaleFor(router.locale),
          },
        })}
        <script
          {...jsonLdScriptProps(
            breadcrumbJsonLd([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Search Rooms', url: `${SITE_URL}/search` },
              { name: room.name, url: canonical },
            ]),
          )}
        />
      </Head>
      <RoomDetailContainer room={room} />
    </>
  );
}

export async function getStaticProps({
  locale,
  params,
}: GetStaticPropsContext) {
  await i18n?.reloadResources();

  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const translations = locale
    ? await serverSideTranslations(locale, ['common'])
    : {};

  let room: Room | null = null;
  try {
    const result = await searchRoom({ slug, limit: 1 }, serverApiHeaders());
    room = result.rooms.find((r) => r.slug === slug) ?? null;
  } catch {
    // API unreachable from the server (e.g. Cloudflare challenge): serve the
    // client-side loader; the browser fetches the room.
    return { props: { ...translations, room: null }, revalidate: 300 };
  }

  if (!room) {
    return { notFound: true, revalidate: 60 };
  }

  return {
    // JSON round-trip drops undefined fields, which Next cannot serialize.
    props: { ...translations, room: JSON.parse(JSON.stringify(room)) },
    revalidate: 300,
  };
}

export const getStaticPaths = async () => {
  return {
    paths: [],
    fallback: 'blocking',
  };
};
