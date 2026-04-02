import React, { memo, useMemo, lazy } from 'react';

const SideMenu = lazy(() => import('../FrontContainer/Components/SideMenu'));

import { useRequest } from '@/components/App';
import { useApp, useLoading } from '@/components/App';
import DefaultTable from '@/components/Default/Table';
import { ADS_DATA } from '@/types/interfaces';
import { capitalizeFLetter } from '@/utils/helpers';

const columns = [
  {
    dataField: '_id',
    text: 'ID',
    hidden: true,
  },
  {
    dataField: 'adsNo',
    text: 'Ad No',
  },
  {
    dataField: 'city',
    text: 'City',
  },
  {
    dataField: 'state',
    text: 'State',
  },
  {
    dataField: 'contact_no',
    text: 'Contact No',
  },
  {
    dataField: 'payment_status',
    text: 'Payment Status',
    sort: false,
    search: false,
  },
  {
    dataField: 'status',
    text: 'Status',
  },
];
function Index() {
  const { state } = useApp();
  const { loading } = useRequest();
  const { ButtonLoader } = useLoading();
  const getAds = useMemo(
    () =>
      state?.getAds && state?.getAds?.result
        ? state?.getAds?.result?.map((ad: ADS_DATA) => ({
            ...ad,
            payment_status: <>{ad.transactions.length ? 'Paid' : 'Unpaid'}</>,
            city: <>{ad.city ? capitalizeFLetter(ad.city) : 'N/A'}</>,
            state: <>{ad.state ? capitalizeFLetter(ad.state) : 'N/A'}</>,
            status: (
              <>
                <span>{ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}</span>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state?.getAds],
  );
  const isLoading = useMemo(() => loading?.removeBanner_LOADING, [loading]);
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
                    <ul className="nav nav-tabs myadd-tabs">
                      <li className="active">
                        <a href="#" className="btn btn_primary">
                          <span className="active-span">Active</span>
                        </a>
                      </li>
                      <li>
                        <a href="#" className="btn btn-info">
                          <span className="active-span">NOT PUBLISHED</span> <span className="ativeads-cunt">0</span>
                        </a>
                      </li>
                      <li>
                        <a href="#" className="btn btn-info">
                          <span className="active-span">Expired</span> <span className="ativeads-cunt">0</span>
                        </a>
                      </li>
                    </ul>
                    <DefaultTable
                      api={{
                        url: 'getAds',
                      }}
                      search={true}
                      columns={columns}
                      data={getAds}
                      limit={10}
                      loading={Boolean(isLoading)}
                      title="Get Ads"
                    />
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
