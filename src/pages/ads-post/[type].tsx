import dynamic from 'next/dynamic';
import Head from 'next/head';

const AdsFrom = dynamic(() => import('@/Layout/ADS/Components/AdsFrom'));
function Index() {
  const homePage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: '247torax #1 Escort Classified Site | Call Girl in India | Create Free Post Ad',
    description:
      'Meet with the high-profile call girls in your city. Find the call girl in Chennai, Bangalore, Hyderabad, Jaipur, Pune, Mumbai, Udaipur. POST YOUR AD absolutely FREE!',
    url: process.env.REACT_BASE_URL + '/ads-post/free',
  };
  return (
    <>
      <Head>
        <title>{homePage.name}</title>
        <meta name="title" content={homePage.name} />
        <meta name="description" content={homePage.description} />
        <meta
          name="keyword"
          content={
            'Call girl Chennai, Call girl in Bangalore, Hyderabad call girl, Escort service Jaipur, Call girl Pune, Call girl in Mumbai, Udaipur call girl, Escort service Jaipur'
          }
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homePage) }}></script>
      </Head>
      <AdsFrom />
    </>
  );
}
Index.auth = true;
Index.meta = {
  title: 'Free Post Ad',
  siteUrl: process.env.REACT_BASE_URL + '/ads-post/free',
  locale: 'en_us',
  ogTitle: 'Adult Classified site in India - 247torax',
  ogType: 'website',
  ogUrl: process.env.REACT_BASE_URL + '/ads-post/free',
  siteName: '247torax',
  ogDescription:
    'Meet with the high-profile call girls in your city. Find the call girl in Chennai, Bangalore, Hyderabad, Jaipur, Pune, Mumbai, Udaipur. POST YOUR AD absolutely FREE!',
};
export default Index;
