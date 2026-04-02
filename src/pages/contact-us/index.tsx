// Components
import dynamic from 'next/dynamic';

import { SuspenseLoader } from '@/components/App/Loader';

// Components
const ContactUs = dynamic(() => import('@/Layout/ContactUs'), {
  loading: () => <SuspenseLoader color={'#002e6e'} />,
  ssr: false,
});

function Index() {
  return (
    <>
      <ContactUs />
    </>
  );
}

Index.auth = true;

Index.meta = {
  title: 'Contact Us Request',
};
export default Index;
