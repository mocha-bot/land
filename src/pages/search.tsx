import type { GetStaticPropsContext } from 'next';
import { i18n } from 'next-i18next/pages';
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';
import { generateNextSeo } from 'next-seo/pages';
import Head from 'next/head';

import { publicRuntimeConfig } from '@/config/runtime';
import {
  buildCanonical,
  buildLanguageAlternates,
  ogLocaleFor,
} from '@/config/seo';
import { RoomSearchContainer } from '@/modules/room/RoomSearchContainer';

type SearchProps = {
  locale?: string;
};

export default function Index({ locale }: SearchProps) {
  const canonical = buildCanonical('/search', locale);

  return (
    <>
      <Head>
        {generateNextSeo({
          title: 'Find Discord Rooms - Public Communities on Mocha',
          description:
            'Browse and join public Discord rooms on Mocha. Filter by tag, language, or activity to find servers that match what you are looking for.',
          canonical,
          languageAlternates: buildLanguageAlternates('/search'),
          openGraph: {
            type: 'website',
            url: canonical,
            locale: ogLocaleFor(locale),
          },
        })}
      </Head>
      <RoomSearchContainer />
    </>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  if (!publicRuntimeConfig.isProduction) {
    await i18n?.reloadResources();
  }

  return {
    props: {
      locale,
      ...(locale ? await serverSideTranslations(locale, ['common']) : {}),
    },
  };
}
