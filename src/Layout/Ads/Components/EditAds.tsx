import { useRouter } from 'next/router';
import React, { useCallback, useEffect } from 'react';

import { useRequest } from '@/components/App';
import { useContainerContext } from '@/Layout/Container/context';
import { REQUEST } from '@/types/interfaces';

import AdsForm from './AdsForm';

function EditAds() {
  const { query } = useRouter();
  const { state: globalState, dispatch: globalDispatch } = useContainerContext();
  const { request } = useRequest();

  const getAdsDetail = useCallback(async () => {
    const res = (await request('getAdsDetail', { id: query.ad_id })) as REQUEST;
    if (res?.data) {
      const resData: any = res.data;
      globalDispatch({
        adsDetail: {
          ...(resData as any),
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query?.ad_id]);

  useEffect(() => {
    if (query?.ad_id) {
      getAdsDetail();
    }
  }, [getAdsDetail, query?.ad_id]);
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Edit Ads</h2>
          </div>
        </div>
      </div>
      {globalState?.adsDetail && <AdsForm {...{ state: globalState, edit: true }} />}
    </div>
  );
}

export default EditAds;
