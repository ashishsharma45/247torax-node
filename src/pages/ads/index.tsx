// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const Ads = dynamic(() => import('@/Layout/Ads'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <Ads />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'My Ads',
};
export default Index;
