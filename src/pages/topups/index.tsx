// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const Topups = dynamic(() => import('@/Layout/Topups'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <Topups />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Topups',
};
export default Index;
