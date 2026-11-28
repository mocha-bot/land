import type {
  GetStaticPathsResult,
  GetStaticPropsContext,
  GetStaticPropsResult,
} from 'next';
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations';
import { generateNextSeo } from 'next-seo/pages';
import Head from 'next/head';

import {
  buildCanonical,
  buildLanguageAlternates,
  DEFAULT_OG_IMAGE,
  ogLocaleFor,
  SITE_URL,
} from '@/config/seo';
import { breadcrumbJsonLd, jsonLdScriptProps } from '@/config/structuredData';
import {
  getSolutionBySlug,
  type Solution,
  solutions,
} from '@/modules/solutions/data';
import { SolutionDetailContainer } from '@/modules/solutions/SolutionDetailContainer';

type Props = {
  solution: Solution;
  locale?: string;
};

export default function SolutionDetailPage({ solution, locale }: Props) {
  const path = `/solutions/${solution.slug}`;
  const canonical = buildCanonical(path, locale);
  const title = `${solution.title} on Discord - Mocha Bot`;
  const { description } = solution;

  return (
    <>
      <Head>
        {generateNextSeo({
          title,
          description,
          canonical,
          languageAlternates: buildLanguageAlternates(path),
          openGraph: {
            type: 'website',
            url: canonical,
            locale: ogLocaleFor(locale),
            title,
            description,
            images: [
              {
                url: DEFAULT_OG_IMAGE,
                width: 1200,
                height: 630,
                alt: 'Mocha Bot Banner',
              },
            ],
          },
        })}
        <script
          {...jsonLdScriptProps(
            breadcrumbJsonLd([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Solutions', url: `${SITE_URL}/solutions` },
              { name: solution.title, url: `${SITE_URL}${path}` },
            ]),
          )}
        />
      </Head>
      <SolutionDetailContainer solution={solution} />
    </>
  );
}

export async function getStaticPaths(): Promise<GetStaticPathsResult> {
  return {
    paths: solutions.map((s) => ({ params: { slug: s.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({
  params,
  locale,
}: GetStaticPropsContext<{ slug: string }>): Promise<
  GetStaticPropsResult<Props>
> {
  const solution = getSolutionBySlug(params?.slug ?? '');

  if (!solution) {
    return { notFound: true };
  }

  return {
    props: {
      solution,
      locale: locale ?? undefined,
      ...(locale ? await serverSideTranslations(locale, ['common']) : {}),
    },
  };
}
