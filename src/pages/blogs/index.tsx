// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const Blogs = dynamic(() => import('@/Layout/Blogs'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <Blogs />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'My Blogs',
};
export default Index;
