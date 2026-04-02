// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const AddCity = dynamic(() => import('@/Layout/City/Components/AddCity'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <AddCity />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'City Add',
};
export default Index;
