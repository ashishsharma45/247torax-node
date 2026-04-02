// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const EditAds = dynamic(() => import('@/Layout/Ads/Components/EditAds'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <EditAds />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Edit Ads',
};
export default Index;
