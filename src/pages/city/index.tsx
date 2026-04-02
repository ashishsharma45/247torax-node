// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const City = dynamic(() => import('@/Layout/City'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <City />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'My City Page',
};
export default Index;
