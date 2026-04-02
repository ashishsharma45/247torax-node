import React, { memo } from 'react';
import Link from 'next/link';

import { useLoading, useApp } from '@/components/App';
import SideMenu from '@/Layout/FrontContainer/Components/SideMenu';

function Index() {
  const { state } = useApp();
  const { ButtonLoader } = useLoading();

  return (
    <>
      {state?.user ? (
        <section className="my-account-sec">
          <div className="container">
            <div className="row">
              <SideMenu />
              <div className="col-md-12 col-lg-10">
                <div className="account-right">
                  <div className="dashboard-wrap">
                    <div className="d-flex">
                      <div className="profile-info">
                        <div className="profile-info-top">
                          <div className="profile-bg">
                            <img loading="lazy" src="assets/img/dd-profile.webp" alt="profile avatar" />
                          </div>
                          <div className="profile-info-cont">
                            <h5>{state?.user.name}</h5>
                            <Link href={`mailto:${state?.user.email}`}>{state?.user.email}</Link>
                          </div>
                        </div>
                        <h6>Welcome to your Account</h6>
                        <p>
                          You can make changes in your profile by clicking on the email. You can also add your alternate
                          email address here.
                        </p>
                      </div>
                      <div className="dashboard-credit-right">
                        <div className="card">
                          <div className="card-header">
                            <h3>ADS</h3>
                          </div>
                          <div className="card-body">
                            <div className="ads-grapsh-panel">
                              <ul>
                                <li>
                                  <img loading="lazy" src="assets/img/ads-icons.webp" alt="profile avatar" />
                                </li>
                                <li>
                                  <h6>Total Ads</h6>
                                  <div className="total-ads">
                                    <span className="tottal-ads-number">0</span>
                                  </div>
                                </li>
                                <li>
                                  <h6>Active</h6>
                                  <div className="total-ads">
                                    <span className="tottal-ads-number">0</span>
                                    <span className="verifyed-ads">
                                      <i className="fa fa-check" aria-hidden="true"></i>
                                    </span>
                                  </div>
                                </li>
                                <li>
                                  <h6>Top Ads</h6>
                                  <div className="total-ads">
                                    <span className="tottal-ads-number">0</span>
                                    <span className="verifyed-ads tops-ads">
                                      <i className="fa fa-arrow-up" aria-hidden="true"></i>
                                    </span>
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <ButtonLoader color="#ff7350" />
      )}
    </>
  );
}

export default memo(Index);
