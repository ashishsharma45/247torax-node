import Head from 'next/head';

import { getDescription } from '@/Layout/Search/service';
import TopRated from '@/Layout/TopRated';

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
    },
  })) as any;

  // Pass data to the page via props
  return { props: { getDescriptions } };
};
function Index({ getDescriptions }: any) {
  return (
    <>
      <Head>
        <title>{getDescriptions.data?.titleTag}</title>
        <meta name="title" content={getDescriptions.data?.titleTag} />
        <meta name="description" content={getDescriptions.data?.descriptionTag} />
        <meta name="robots" content="index, follow" />
        <meta name="keyword" content={getDescriptions.data?.keywordTag} />
      </Head>
      <TopRated descriptionData={getDescriptions.data} />
    </>
  );
}
Index.auth = false;
Index.meta = {
  title: 'Top Rated Call Girl',
};

export default Index;
