import React, { memo } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const ForgotForm = dynamic(() => import('./Component/ForgotForm'));

import { useLoading, useApp } from '@/components/App';

function Index() {
  const { state } = useApp();
  const { ButtonLoader } = useLoading();
  return state?.user ? (
    <ButtonLoader color="#ff7350" />
  ) : (
    <>
      <section className="login-wrap">
        <div className="container">
          <div className="login-inner">
            <div className="row">
              <div className="col-md-6 login-img" style={{ backgroundImage: `url(/assets/img/login-bg.webp)` }}>
                <div className="login-cont">
                  <h3>ALREADY HAVE AN ACCOUNT?</h3>
                  <div className="login-info">
                    <p>Signup Today and become a part of India's #1 Adult Classified Portal</p>
                    <p>Publish without a confirmation e-mail address (Free)</p>
                    <p>Manage your ads easily (Free)</p>
                  </div>
                  <Link href="/login" className="btn signup-btn clickable">
                    LOGIN HERE
                  </Link>
                </div>
              </div>
              <div className="col-md-6">
                <ForgotForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default memo(Index);
