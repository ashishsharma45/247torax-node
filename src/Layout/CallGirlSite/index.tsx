import React, { memo, useMemo } from 'react';
import dynamic from 'next/dynamic';

const TopCity = dynamic(() => import('../Search/Components/TopCity'));
const Description = dynamic(() => import('../Search/Components/Description'));
const BannerAds = dynamic(() => import('../Search/Components/BannerAds'));
const BreadCrumb = dynamic(() => import('./Components/BreadCrumb'));
const HomeBlogPage = dynamic(() => import('../Home/Components/HomeBlogPage'));

import { QUERY_DATA } from '@/types/interfaces';

function Index(props: any) {
  const queryData: QUERY_DATA = useMemo(() => {
    return {
      category: 'escorts',
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <section className="breadcrum-sec" style={{ marginTop: '6%' }}>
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
        <Description descriptionData={props.descriptionData} />
        <BannerAds />
        <TopCity queryData={queryData} />
        <HomeBlogPage blogsData={props.descriptionData.latestBlogs} />
      </section>
    </>
  );
}

export default memo(Index);
