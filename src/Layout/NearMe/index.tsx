import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import InfiniteScroll from 'react-infinite-scroll-component';
import 'react-responsive-carousel/lib/styles/carousel.min.css'; // requires a loader

import { ADS_DATA, QUERY_DATA, REQUEST } from '@/types/interfaces';
import { useLoading, useRequest } from '@/components/App';
import { useCommonReducer } from '@/components/App/reducer';

const AdsItem = dynamic(() => import('../Search/Components/AdsItem'));
const TopCity = dynamic(() => import('../Search/Components/TopCity'));
const Description = dynamic(() => import('../Search/Components/Description'));
const BannerAds = dynamic(() => import('../Search/Components/BannerAds'));
const HomeBlogPage = dynamic(() => import('../Home/Components/HomeBlogPage'));

const SimilarCity = dynamic(() => import('./Components/SimilarCity'));
const BreadCrumb = dynamic(() => import('./Components/BreadCrumb'));

function Index(props: any) {
  const { dispatch: globalDispatch } = useCommonReducer();
  const { loading, request } = useRequest();
  const [page, setPage] = useState(1);
  const { ButtonLoader } = useLoading();
  const [data, setData]: any = useState([]);
  const [area, setArea]: any = useState([]);
  const [stateData, setStateData]: any = useState([]);

  const queryData: QUERY_DATA = useMemo(() => {
    return {
      category: 'escorts',
      state: props.currentLocation,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.currentLocation]);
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
        ...queryData,
      })) as REQUEST;
      if (req?.status) {
        if (page === 1) {
          setData(req?.data?.result);

          if (req?.data?.city) setArea(req?.data?.city);
          if (req?.data?.state) setStateData(req?.data?.state[0]);
        } else {
          setData((p: any) => [...p, ...(req?.data?.result ?? [])]);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [page, props.currentLocation],
  );

  useEffect(() => {
    if (queryData.category || queryData.state) {
      globalDispatch(queryData);
      initialize(1);
    }
  }, [initialize, queryData, props.currentLocation, globalDispatch]);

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
          <BreadCrumb queryData={queryData} />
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
        <TopCity queryData={queryData} />
        <Description descriptionData={props.descriptionData} />
        <BannerAds />
        <HomeBlogPage blogsData={props.descriptionData.latestBlogs} />
        {area.length ? <SimilarCity areaData={area} queryData={queryData} stateData={stateData} /> : null}
      </section>
    </>
  );
}

export default memo(Index);
