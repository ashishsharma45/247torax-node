import { useRouter } from 'next/router';
import React, { useCallback, useEffect } from 'react';

import { useRequest } from '@/components/App';
import { useContainerContext } from '@/Layout/Container/context';
import { REQUEST } from '@/types/interfaces';

import BannerForm from './BannerForm';

function EditBanner() {
  const { query } = useRouter();
  const { state: globalState, dispatch: globalDispatch } = useContainerContext();
  const { request } = useRequest();

  const getBannerDetail = useCallback(async () => {
    const res = (await request('getBannerDetail', { id: query.banner_id })) as REQUEST;
    if (res?.data) {
      const resData: any = res.data;
      globalDispatch({
        bannerDetail: {
          ...(resData as any),
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query?.banner_id]);

  useEffect(() => {
    if (query?.banner_id) {
      getBannerDetail();
    }
  }, [getBannerDetail, query?.banner_id]);
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Edit Course</h2>
          </div>
        </div>
      </div>
      {globalState?.bannerDetail && <BannerForm {...{ state: globalState, edit: true }} />}
    </div>
  );
}

export default EditBanner;
