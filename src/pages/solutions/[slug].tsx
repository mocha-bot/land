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

// Search results show about 155 characters; cut at a word so it reads cleanly.
function clipDescription(text: string, max = 155): string {
  if (text.length <= max) {
    return text;
  }
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

type Props = {
  solution: Solution;
  locale?: string;
};

export default function SolutionDetailPage({ solution, locale }: Props) {
  const path = `/solutions/${solution.slug}`;
  const canonical = buildCanonical(path, locale);
  const title = `${solution.title} on Discord`;
  const description = clipDescription(solution.description);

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
