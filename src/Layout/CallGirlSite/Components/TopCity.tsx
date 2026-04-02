import React, { memo } from 'react';
import Link from 'next/link';

function TopCity(props: any) {
  const { queryData } = props;
  return (
    <div className="local-area">
      <div className="container">
        <div className="local-area-title">
          <h2>Top-Rated Call Girls in Tier 1 Cities</h2>
        </div>
        <div className="local-area-listing">
          {queryData?.state?.toLowerCase() != 'bangalore' ? (
            <div className="area-box">
              <Link href={`/${queryData.category}/bangalore`}>Call Girl in Bangalore</Link>
            </div>
          ) : null}
          {queryData?.state?.toLowerCase() != 'pune' ? (
            <div className="area-box">
              <Link href={`/${queryData.category}/pune`}>Call Girl in Pune</Link>
            </div>
          ) : null}
          {queryData?.state?.toLowerCase() != 'jaipur' ? (
            <div className="area-box">
              <Link href={`/${queryData.category}/jaipur`}>Call Girl in Jaipur</Link>
            </div>
          ) : null}
          {queryData?.state?.toLowerCase() != 'mumbai' ? (
            <div className="area-box">
              <Link href={`/${queryData.category}/mumbai`}>Call Girl in Mumbai</Link>
            </div>
          ) : null}

          {queryData?.state?.toLowerCase() != 'chennai' ? (
            <div className="area-box">
              <Link href={`/${queryData.category}/Chennai`}>Call Girl in Chennai</Link>
            </div>
          ) : null}

          {queryData?.state?.toLowerCase() != 'udaipur' ? (
            <div className="area-box">
              <Link href={`/${queryData.category}/udaipur`}>Call Girl in Udaipur</Link>
            </div>
          ) : null}
          {queryData?.state?.toLowerCase() != 'hyderabad' ? (
            <div className="area-box">
              <Link href={`/${queryData.category}/Hyderabad`}>Call Girl in Hyderabad</Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default memo(TopCity);
