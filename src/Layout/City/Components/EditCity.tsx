import { useRouter } from 'next/router';
import React, { useCallback, useEffect } from 'react';

import { useRequest } from '@/components/App';
import { useContainerContext } from '@/Layout/Container/context';
import { REQUEST } from '@/types/interfaces';

import CityForm from './CityForm';

function EditCity() {
  const { query } = useRouter();
  const { state: globalState, dispatch: globalDispatch } = useContainerContext();
  const { request } = useRequest();

  const getCityDetail = useCallback(async () => {
    const res = (await request('getCityDetail', { id: query.city_id })) as REQUEST;
    if (res?.data) {
      const resData: any = res.data;
      globalDispatch({
        CityDetail: {
          ...(resData as any),
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query?.city_id]);

  useEffect(() => {
    if (query?.city_id) {
      getCityDetail();
    }
  }, [getCityDetail, query?.city_id]);
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Edit Front Page</h2>
          </div>
        </div>
      </div>
      {globalState?.CityDetail && <CityForm {...{ state: globalState, edit: true }} />}
    </div>
  );
}

export default EditCity;
