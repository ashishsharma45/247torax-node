// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const Credits = dynamic(() => import('@/Layout/Credits'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <Credits />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Credits',
};
export default Index;
