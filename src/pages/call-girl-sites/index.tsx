import Head from 'next/head';

import CallGirlSite from '@/Layout/CallGirlSite';
import { getDescription } from '@/Layout/Search/service';

const Index = ({ getDescriptions }: any) => {
  const homePage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: '247torax #1 Escort Classified Site | Call Girl in India | Blogs',
    description:
      'Meet with the high-profile call girls in your city. Find the call girl in Chennai, Bangalore, Hyderabad, Jaipur, Pune, Mumbai, Udaipur. POST YOUR AD absolutely FREE!',
    url: process.env.REACT_BASE_URL + '/call-girl-near-me',
  };
  return (
    <>
      <Head>
        <title>{getDescriptions.data?.titleTag}</title>
        <meta name="description" content={getDescriptions.data?.descriptionTag} />
        <meta name="keyword" content={getDescriptions.data?.keywordTag} />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homePage) }}></script>
      </Head>
      <CallGirlSite descriptionData={getDescriptions.data} />{' '}
    </>
  );
};

Index.auth = false;

export const getServerSideProps = async ({ req }: any) => {
  const urlParts = req.headers['x-forwarded-host'].split('.');
  if (urlParts.length >= 3) {
    return {
      redirect: {
        destination: `https://247torax.com${req.url}`,
        permanent: false, // Set to true if this is a permanent redirect (301)
      },
    };
  }

  const getDescriptions = (await getDescription({
    payload: {
      category: 'escorts',
      page: 'call-sites',
    },
  })) as any;

  // Pass data to the page via props
  return { props: { getDescriptions } };
};

export default Index;
