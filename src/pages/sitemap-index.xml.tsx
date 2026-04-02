import { getSitemap } from '../utils/sitemap';

// eslint-disable-next-line @typescript-eslint/no-empty-function
export default function Sitemap() {}

export const getServerSideProps = async ({ res }: any) => {
  const sitemap = await getSitemap();

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap.sitemapIndexXml);
  res.end();

  return {
    props: {},
  };
};
