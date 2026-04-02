// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const Add = dynamic(() => import('@/Layout/Credits/Components/Add'), {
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
  title: 'Credits Add',
};
export default Index;
