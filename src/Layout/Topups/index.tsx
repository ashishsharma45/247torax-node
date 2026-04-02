import Link from 'next/link';
import React, { memo, useMemo } from 'react';
import { Button } from 'react-bootstrap';

import { useRequest } from '@/components/App';
import DefaultTable from '@/components/Default/Table';
import { useContainerContext } from '@/Layout/Container/context';
import { REQUEST, TOPUPS } from '@/types/interfaces';
import { confirmDialog, statusText } from '@/utils/helpers';
const columns = [
  {
    dataField: 'id',
    text: 'ID',
    hidden: true,
  },
  {
    dataField: 'title',
    text: 'Title',
  },
  {
    dataField: 'price',
    text: 'Price (INR)',
  },
  {
    dataField: 'discount_price',
    text: 'Discount Price (INR)',
  },
  {
    dataField: 'discount_percent',
    text: 'Discount Percent (%)',
  },
  {
    dataField: 'status',
    text: 'Status',
  },
  {
    dataField: 'action',
    text: 'Action',
    search: false,
  },
];

function Index() {
  const { request, loading } = useRequest();
  const { state: globalState } = useContainerContext();
  const remove = async (id: string) => {
    const confirm = await confirmDialog('Are you sure to remove Topups');
    if (confirm) (await request('REMOVE_TOPUPS', { id: id })) as REQUEST;
  };

  const getTopups = useMemo(
    () =>
      globalState?.getTopups && globalState?.getTopups?.result
        ? globalState?.getTopups?.result?.map((topups: TOPUPS) => ({
            ...topups,
            status: (
              <p className={`text-capitalize badge rounded-pill bg-${topups.status ? 'success' : 'danger'}`}>
                {statusText(topups.status)}
              </p>
            ),
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <span className="pr-1">
                    <Link href={`/topups/edit/${topups.id}`} className="btn_table">
                      <i className="fa fa-pencil text-success"></i>
                    </Link>
                  </span>
                  <Button variant="link" onClick={() => remove(topups.id)} className="btn_table">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getTopups],
  );

  const isLoading = useMemo(() => loading?.REMOVE_TOPUPS_LOADING, [loading]);
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Topups List</h2>
          </div>
          <div className="col-md-4 ">
            <div className="headingBtn">
              <div className="d-flex ">
                <Link href="/topups/add">
                  <Button className="customBtn">Add Topups</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DefaultTable
        api={{
          url: 'getTopups',
        }}
        search={true}
        columns={columns}
        data={getTopups}
        loading={Boolean(isLoading)}
        title="Topups"
      />
    </div>
  );
}

export default memo(Index);
