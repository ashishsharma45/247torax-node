// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const EditCity = dynamic(() => import('@/Layout/City/Components/EditCity'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <EditCity />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Edit City',
};
export default Index;
