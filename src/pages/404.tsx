import type { GetStaticPropsContext } from 'next';
import { i18n, useTranslation } from 'next-i18next/pages';
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';
import { generateNextSeo } from 'next-seo/pages';
import getConfig from 'next/config';
import Head from 'next/head';

import { NotFoundUI } from '@/components/ErrorPages/NotFoundUI';

const { publicRuntimeConfig } = getConfig();

function Page404() {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        {generateNextSeo({
          title: 'Page Not Found',
          description: 'The page you are looking for could not be found.',
          noindex: true,
          nofollow: true,
        })}
      </Head>
      <NotFoundUI
        title={t('common:not_found.title')}
        descriptions={t('common:not_found.descriptions', {
          returnObjects: true,
        })}
      />
    </>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  if (!publicRuntimeConfig.isProduction) {
    await i18n?.reloadResources();
  }

  return {
    props: {
      ...(locale ? await serverSideTranslations(locale, ['common']) : {}),
    },
  };
}

export default Page404;
