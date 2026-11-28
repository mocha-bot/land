import type { GetStaticPropsContext } from 'next';
import { i18n, useTranslation } from 'next-i18next/pages';
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';
import { generateNextSeo } from 'next-seo/pages';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import { NotFoundUI } from '@/components/ErrorPages/NotFoundUI';
import { ServerErrorUI } from '@/components/ErrorPages/ServerErrorUI';
import {
  buildCanonical,
  buildLanguageAlternates,
  ogLocaleFor,
  SITE_URL,
} from '@/config/seo';
import { breadcrumbJsonLd, jsonLdScriptProps } from '@/config/structuredData';
import { RoomDetailContainer } from '@/modules/room/detail/RoomDetailContainer';
import { RoomDetailSkeleton } from '@/modules/room/RoomDetailSkeleton';
import type { Room } from '@/modules/room/roomEntity';
import { useSearchRoomQuery } from '@/modules/room/roomHook';

export default function Index() {
  const { t } = useTranslation();
  const router = useRouter();
  const { slug } = router.query;
  const [room, setRoom] = useState<Room | null>(null);

  const { data, isLoading, error } = useSearchRoomQuery(
    { slug: slug as string, bypassCf: false },
    { enabled: !!slug },
  );

  useEffect(() => {
    if (data?.rooms && data.rooms.length > 0) {
      setRoom(data.rooms[0]);
    }
  }, [data]);

  if (isLoading) {
    return (
      <>
        <Head>
          {generateNextSeo({
            title: 'Loading room',
            noindex: true,
            nofollow: true,
          })}
        </Head>
        <RoomDetailSkeleton />
      </>
    );
  }

  // Handle errors
  if (error) {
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
  if (!room || (data && data.rooms.length === 0)) {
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
    `Join ${room.name} on Mocha — a cross-server Discord community room.`;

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

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  await i18n?.reloadResources();

  return {
    props: {
      ...(locale ? await serverSideTranslations(locale, ['common']) : {}),
    },
  };
}

export const getStaticPaths = async () => {
  return {
    paths: [],
    fallback: 'blocking',
  };
};
