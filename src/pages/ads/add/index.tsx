// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const AddAds = dynamic(() => import('@/Layout/Ads/Components/AddAds'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <AddAds />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Ads Add',
};
export default Index;
