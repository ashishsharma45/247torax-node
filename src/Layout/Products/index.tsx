import Link from 'next/link';
import React, { memo, useMemo } from 'react';
import { Button } from 'react-bootstrap';

import { useRequest } from '@/components/App';
import DefaultTable from '@/components/Default/Table';
import { useContainerContext } from '@/Layout/Container/context';
import { PRODUCTS, REQUEST } from '@/types/interfaces';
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
    dataField: 'sub_title',
    text: 'Sub Title',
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
    const confirm = await confirmDialog('Are you sure to remove Products');
    if (confirm) (await request('REMOVE_PRODUCTS', { id: id })) as REQUEST;
  };

  const getProducts = useMemo(
    () =>
      globalState?.getProducts && globalState?.getProducts?.result
        ? globalState?.getProducts?.result?.map((product: PRODUCTS) => ({
            ...product,
            status: (
              <p className={`text-capitalize badge rounded-pill bg-${product.status ? 'success' : 'danger'}`}>
                {statusText(product.status)}
              </p>
            ),
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <span className="pr-1">
                    <Link href={`/products/edit/${product.id}`} className="btn_table ">
                      <i className="fa fa-pencil text-success"></i>
                    </Link>
                  </span>
                  <Button variant="link" onClick={() => remove(product.id)} className="btn_table ">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getProducts],
  );

  const isLoading = useMemo(() => loading?.REMOVE_PRODUCTS_LOADING, [loading]);
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Products List</h2>
          </div>
          <div className="col-md-4 ">
            <div className="headingBtn">
              <div className="d-flex ">
                <Link href="/products/add">
                  <Button className="customBtn">Add Product</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DefaultTable
        api={{
          url: 'getProducts',
        }}
        search={true}
        columns={columns}
        data={getProducts}
        loading={Boolean(isLoading)}
        title="Products"
      />
    </div>
  );
}

export default memo(Index);
