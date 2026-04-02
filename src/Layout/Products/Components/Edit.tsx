import { useRouter } from 'next/router';
import React, { useCallback, useEffect } from 'react';

import { useRequest } from '@/components/App';
import { useContainerContext } from '@/Layout/Container/context';
import { REQUEST } from '@/types/interfaces';

import FormPage from './FormPage';

function Edit() {
  const { query } = useRouter();
  const { state: globalState, dispatch: globalDispatch } = useContainerContext();
  const { request } = useRequest();

  const getDetail = useCallback(async () => {
    const res = (await request('GET_PRODUCTS_DETAILS', { id: query.id })) as REQUEST;
    if (res?.data) {
      const resData: any = res.data;
      globalDispatch({
        detail: {
          ...(resData as any),
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query?.id]);

  useEffect(() => {
    if (query?.id) {
      getDetail();
    }
  }, [getDetail, query?.id]);
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Edit Products</h2>
          </div>
        </div>
      </div>
      {globalState?.detail && <FormPage {...{ state: globalState, edit: true }} />}
    </div>
  );
}

export default Edit;
