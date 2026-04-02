// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const Products = dynamic(() => import('@/Layout/Products'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <Products />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Products',
};
export default Index;
