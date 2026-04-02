import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import InfiniteScroll from 'react-infinite-scroll-component';

import { useLoading, useRequest } from '@/components/App';
import { ADS_DATA, REQUEST } from '@/types/interfaces';

const AdsItem = dynamic(() => import('../Search/Components/AdsItem'));
const BreadCrumb = dynamic(() => import('../Search/Components/BreadCrumb'));
const TopCity = dynamic(() => import('../Search/Components/TopCity'));
const Description = dynamic(() => import('../Search/Components/Description'));
const SimilarCity = dynamic(() => import('../Search/Components/SimilarCity'));
const BannerAds = dynamic(() => import('../Search/Components/BannerAds'));
const HomeBlogPage = dynamic(() => import('../Home/Components/HomeBlogPage'));

function Index(props: any) {
  const { loading, request } = useRequest();
  const [page, setPage] = useState(1);
  const { ButtonLoader } = useLoading();
  const [data, setData]: any = useState([]);

  const fetchMoreData = () => {
    if (data.length !== 0) {
      setPage(page + 1);
    } else {
      setPage(1);
    }
  };
  const initialize = useCallback(
    async (page: number) => {
      const req: any = (await request('GET_SEARCH', {
        limit: 5,
        page,
        category: 'escorts',
        is_top_rated: '1',
      })) as REQUEST;
      if (req?.status) {
        if (page === 1) {
          setData(req?.data?.result);
        } else {
          setData((p: any) => [...p, ...(req?.data?.result ?? [])]);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [page],
  );

  useEffect(() => {
    initialize(1);
  }, [initialize]);

  const children = useMemo(() => {
    if (data.length === 0) return <span>There is no events found.</span>;
    return (
      <>
        {data?.map((ads: ADS_DATA) => (
          <div key={ads.id} className={ads.ads_images.length !== 0 ? 'ads-listing' : 'ads-img-listing ads-listing'}>
            <AdsItem ads={ads} />
          </div>
        ))}
      </>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, ButtonLoader, loading]);

  const isLoading = useMemo(() => loading?.GET_SEARCH_LOADING, [loading]);

  return (
    <>
      {/* <SearchPage /> */}
      <section className="breadcrum-sec">
        <div className="container">
          <BreadCrumb queryData={{ category: 'escorts' }} />
          <div className="ads-inner-title-cls">
            <h1 className="cat_title">
              {props.descriptionData.h1Tag ||
                'List of Verified Call Girls in India with Photos. Choose city and search for Escort Service'}
            </h1>
            <p>{props.descriptionData.small_description}</p>
          </div>
        </div>
      </section>
      <section className="ads-sec" id="adSection">
        <div className="container">
          <InfiniteScroll
            dataLength={data.length} //This is important field to render the next data
            next={fetchMoreData}
            hasMore={true}
            loader={isLoading ? ButtonLoader({ color: '#101828' }) : null}
            refreshFunction={() => initialize(page)}
            pullDownToRefresh={true}
            pullDownToRefreshThreshold={1}
          >
            {children}
          </InfiniteScroll>
        </div>
        <TopCity queryData={{ category: 'escorts' }} />
        <Description descriptionData={props.descriptionData} />
        <BannerAds />
        <HomeBlogPage blogsData={props.descriptionData.latestBlogs} />
        <SimilarCity areaData={props.descriptionData} queryData={{ category: 'escorts' }} />
      </section>
    </>
  );
}

export default memo(Index);
