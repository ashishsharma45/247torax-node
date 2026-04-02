// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const Edit = dynamic(() => import('@/Layout/Products/Components/Edit'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <Edit />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Edit Products',
};
export default Index;
