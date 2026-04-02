import Link from 'next/link';
import React, { memo, useMemo } from 'react';
import { Button } from 'react-bootstrap';

import { useRequest } from '@/components/App';
import DefaultTable from '@/components/Default/Table';
import { useContainerContext } from '@/Layout/Container/context';
import { BLOGSPAGE, REQUEST } from '@/types/interfaces';
import { confirmDialog } from '@/utils/helpers';
const columns = [
  {
    dataField: '_id',
    text: 'ID',
    hidden: true,
  },
  {
    dataField: 'category',
    text: 'Category',
  },
  {
    dataField: 'title',
    text: 'Title',
  },
  {
    dataField: 'image',
    text: 'Image',
    search: false,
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
    const confirm = await confirmDialog('Are you sure to remove Blogs');
    if (confirm) (await request('removeBlogs', { id: id })) as REQUEST;
  };

  const getBlogs = useMemo(
    () =>
      globalState?.getBlogs && globalState?.getBlogs?.result
        ? globalState?.getBlogs?.result?.map((blog: BLOGSPAGE) => ({
            ...blog,
            image: (
              <>
                <img src={blog.image} alt="Blogs Image" style={{ width: '50px', height: '50px' }} />
              </>
            ),
            action: (
              <>
                <div className="d-flex justify-content-end">
                  <span className="pr-1">
                    <Link href={`/blogs/edit/${blog.id}`} className="btn_table">
                      <i className="fa fa-pencil text-success"></i>
                    </Link>
                  </span>
                  <Button variant="link" onClick={() => remove(blog.id)} className="btn_table">
                    <i className="fa fa-trash text-danger"></i>
                  </Button>
                </div>
              </>
            ),
          }))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [globalState?.getBlogs],
  );

  const isLoading = useMemo(() => loading?.removeBlogs_LOADING, [loading]);
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Blogs List</h2>
          </div>
          <div className="col-md-4 ">
            <div className="headingBtn">
              <div className="d-flex ">
                <Link href="/blogs/add">
                  <Button className="customBtn">Add Blog</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DefaultTable
        api={{
          url: 'getBlogs',
        }}
        search={true}
        columns={columns}
        data={getBlogs}
        loading={Boolean(isLoading)}
        title="Blogs"
      />
    </div>
  );
}

export default memo(Index);
