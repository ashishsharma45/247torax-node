import { useRouter } from 'next/router';
import React, { useCallback, useEffect } from 'react';

import { useRequest } from '@/components/App';
import { useContainerContext } from '@/Layout/Container/context';
import { REQUEST } from '@/types/interfaces';

import BlogsForm from './BlogsForm';

function EditBlogs() {
  const { query } = useRouter();
  const { state: globalState, dispatch: globalDispatch } = useContainerContext();
  const { request } = useRequest();

  const getBlogsDetail = useCallback(async () => {
    const res = (await request('getBlogsDetail', { id: query.blog_id })) as REQUEST;
    if (res?.data) {
      const resData: any = res.data;
      globalDispatch({
        blogsDetail: {
          ...(resData as any),
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query?.blog_id]);

  useEffect(() => {
    if (query?.blog_id) {
      getBlogsDetail();
    }
  }, [getBlogsDetail, query?.blog_id]);
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Edit Blog</h2>
          </div>
        </div>
      </div>
      {globalState?.blogsDetail && <BlogsForm {...{ state: globalState, edit: true }} />}
    </div>
  );
}

export default EditBlogs;
