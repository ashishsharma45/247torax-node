import { getSitemap } from '../utils/massagesitemap';

// eslint-disable-next-line @typescript-eslint/no-empty-function
export default function Sitemap() {}

export const getServerSideProps = async ({ res }: any) => {
  const sitemap = await getSitemap();

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};
