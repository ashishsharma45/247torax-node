// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const Add = dynamic(() => import('@/Layout/Products/Components/Add'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <Add />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Products Add',
};
export default Index;
