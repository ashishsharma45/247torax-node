import dynamic from 'next/dynamic';
import Head from 'next/head';
import type { GetServerSidePropsContext } from 'next';

import { getBlogsDescription } from '@/Layout/Blogs/service';

const BlogDetails = dynamic(() => import('@/Layout/Blogs/Components/details'));

export const getServerSideProps = async (context: GetServerSidePropsContext) => {
  const slug = context.params?.slug as string;
  console.log('Correct slug:', slug);

  // If there's no slug, it's a 404
  if (!slug) {
    return {
      notFound: true,
    };
  }

  const getDescriptions = (await getBlogsDescription({
    payload: {
      slug: slug,
    },
  })) as any;

  // If no blog is found for the slug, return 404
  if (!getDescriptions?.data?.blog) {
    return {
      notFound: true,
    };
  }

  return { props: { getDescriptions, slug: slug } };
};

function Index({ getDescriptions, slug }: any) {
  const homePage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: getDescriptions.data?.blog?.meta_title,
    description: getDescriptions.data?.blog?.meta_description,
    url: process.env.REACT_BASE_URL + '/blogs/' + slug,
  };
  console.log({ slug, getDescriptions });
  return (
    <>
      <Head>
        <title>{getDescriptions.data?.blog?.meta_title}</title>
        <meta name="description" content={getDescriptions.data?.blog?.meta_description} />
        <meta name="keyword" content={getDescriptions.data?.blog?.meta_keyword} />
        <meta property="og:locale" content="en"></meta>
        <meta property="og:title" content={getDescriptions.data?.blog?.meta_title}></meta>
        <meta property="og:url" content={homePage.url}></meta>
        <meta property="og:description" content={getDescriptions.data?.blog?.meta_social_description}></meta>
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homePage) }}></script>
      </Head>
      <BlogDetails data={getDescriptions.data} />
    </>
  );
}

export default Index;
