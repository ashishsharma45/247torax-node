// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const AddBlog = dynamic(() => import('@/Layout/Blogs/Components/AddBlog'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <AddBlog />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Blog Add',
};
export default Index;
