import Link from 'next/link';
import React, { memo, useMemo } from 'react';
import { Button } from 'react-bootstrap';

import { useRequest } from '@/components/App';
import DefaultTable from '@/components/Default/Table';
import { useContainerContext } from '@/Layout/Container/context';
import { CREDITS, REQUEST } from '@/types/interfaces';
import { confirmDialog, statusText } from '@/utils/helpers';
const columns = [
  {
    dataField: 'id',
    text: 'ID',
    hidden: true,
  },
  {
    dataField: 'total_credits',
    text: 'Total Credits',
  },
  {
    dataField: 'current_credits',
    text: 'Current Credits',
  },
  {
    dataField: 'free_credits',
    text: 'Free Credits',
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
    text: 'Discount percent (%)',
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
    const confirm = await confirmDialog('Are you sure to remove Credits');
    if (confirm) (await request('REMOVE_CREDITS', { id: id })) as REQUEST;
  };

  const getCredits = useMemo(
    () =>
      globalState?.getCredits && globalState?.getCredits?.result
        ? globalState?.getCredits?.result?.map((credits: CREDITS) => ({
            ...credits,
            status: (
              <p className={`text-capitalize badge rounded-pill bg-${credits.status ? 'success' : 'danger'}`}>
                {statusText(credits.status)}
              </p>
            ),
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <span className="pr-1">
                    <Link href={`/credits/edit/${credits.id}`} className="btn_table ">
                      <i className="fa fa-pencil text-success"></i>
                    </Link>
                  </span>
                  <Button variant="link" onClick={() => remove(credits.id)} className="btn_table ">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getCredits],
  );

  const isLoading = useMemo(() => loading?.REMOVE_CREDITS_LOADING, [loading]);
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Credits List</h2>
          </div>
          <div className="col-md-4 ">
            <div className="headingBtn">
              <div className="d-flex ">
                <Link href="/credits/add">
                  <Button className="customBtn">Add Credits</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DefaultTable
        api={{
          url: 'getCredits',
        }}
        search={true}
        columns={columns}
        data={getCredits}
        loading={Boolean(isLoading)}
        title="Credits"
      />
    </div>
  );
}

export default memo(Index);
