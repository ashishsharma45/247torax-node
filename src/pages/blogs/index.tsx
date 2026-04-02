import Head from 'next/head';

import Blogs from '@/Layout/Blogs';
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

  return {};
};
function Index() {
  const homePage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: '247torax #1 Escort Classified Site | Call Girl in India | Blogs',
    description:
      'Meet with the high-profile call girls in your city. Find the call girl in Chennai, Bangalore, Hyderabad, Jaipur, Pune, Mumbai, Udaipur. POST YOUR AD absolutely FREE!',
    url: process.env.REACT_BASE_URL + '/blogs',
  };
  return (
    <>
      <Head>
        <title>{homePage.name}</title>
        <meta name="description" content={homePage.description} />
        <meta
          name="keyword"
          content={
            'Call girl Chennai, Call girl in Bangalore, Hyderabad call girl, Escort service Jaipur, Call girl Pune, Call girl in Mumbai, Udaipur call girl, Escort service Jaipur'
          }
        />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homePage) }}></script>
      </Head>
      <Blogs />
    </>
  );
}
Index.auth = false;
Index.meta = {
  siteUrl: process.env.REACT_BASE_URL + '/blogs',
  locale: 'en_us',
  ogTitle: 'Adult Classified site in India - 247torax',
  ogType: 'website',
  ogUrl: process.env.REACT_BASE_URL + '/blogs',
  siteName: '247torax',
  ogDescription:
    'Meet with the high-profile call girls in your city. Find the call girl in Chennai, Bangalore, Hyderabad, Jaipur, Pune, Mumbai, Udaipur. POST YOUR AD absolutely FREE!',
};
export default Index;
