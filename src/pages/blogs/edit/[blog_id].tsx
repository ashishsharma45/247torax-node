// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const EditBlog = dynamic(() => import('@/Layout/Blogs/Components/EditBlog'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <EditBlog />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Edit Blog',
};
export default Index;
