import Link from 'next/link';
import React, { memo, useMemo } from 'react';
import { Button } from 'react-bootstrap';

import { useRequest } from '@/components/App';
import DefaultTable from '@/components/Default/Table';
import { useContainerContext } from '@/Layout/Container/context';
import { CITY, REQUEST } from '@/types/interfaces';
import { confirmDialog } from '@/utils/helpers';
const columns = [
  {
    dataField: '_id',
    text: 'ID',
    hidden: true,
  },
  {
    dataField: 'name',
    text: 'Name',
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
    const confirm = await confirmDialog('Are you sure to remove City');
    if (confirm) (await request('remove', { id: id })) as REQUEST;
  };

  const getCity = useMemo(
    () =>
      globalState?.getCity && globalState?.getCity?.result
        ? globalState?.getCity?.result?.map((city: CITY) => ({
            ...city,
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <span className="pr-1">
                    <Link href={`/city/edit/${city.id}`} className="btn_table">
                      <i className="fa fa-pencil text-success"></i>
                    </Link>
                  </span>
                  <Button variant="link" onClick={() => remove(city.id)} className="btn_table">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getCity],
  );

  const isLoading = useMemo(() => loading?.remove_LOADING, [loading]);
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>City List</h2>
          </div>
          <div className="col-md-4 ">
            <div className="headingBtn">
              <div className="d-flex ">
                <Link href="/city/add">
                  <Button className="customBtn">Add City</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DefaultTable
        api={{
          url: 'getCity',
        }}
        search={true}
        columns={columns}
        data={getCity}
        loading={Boolean(isLoading)}
        title="City Page"
      />
    </div>
  );
}

export default memo(Index);
