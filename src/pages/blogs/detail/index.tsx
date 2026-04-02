import dynamic from 'next/dynamic';

const Blogs = dynamic(() => import('@/Layout/Blogs'));
function Index() {
  return (
    <>
      <Blogs />
    </>
  );
}
Index.auth = false;
Index.meta = {
  title: 'Blogs',
  siteUrl: process.env.REACT_BASE_URL + '/blog-detail',
  locale: 'en_us',
  ogTitle: 'Adult Classified site in India - 247torax',
  ogType: 'website',
  ogUrl: process.env.REACT_BASE_URL + '/blog-detail',
  siteName: '247torax',
  ogDescription:
    'Meet with the high-profile call girls in your city. Find the call girl in Chennai, Bangalore, Hyderabad, Jaipur, Pune, Mumbai, Udaipur. POST YOUR AD absolutely FREE!',
};
export default Index;
