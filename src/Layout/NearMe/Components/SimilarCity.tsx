import React, { memo } from 'react';
import Link from 'next/link';

import { capitalize } from '@/utils/helpers';

function SimilarCity(props: any) {
  const { areaData, queryData, stateData } = props;
  return (
    <div className="local-area">
      <div className="container">
        <div className="local-area-title">
          <h2>Premium Call Girls Near Your City</h2>
        </div>
        <div className="local-area-listing">
          {queryData?.state && queryData?.state.toLowerCase() != stateData.toLowerCase() ? (
            <div className="area-box">
              <Link href={`/${queryData.category}/${stateData.toLowerCase()}`} title={stateData + 'Call Girls'}>
                {capitalize(stateData) + ' Call Girls'}
              </Link>
            </div>
          ) : null}

          {areaData &&
            areaData.map((item: string, index: number) => (
              <div key={index} className="area-box">
                <Link href={`/${queryData.category}/${item.toLowerCase()}`} title={item + 'Call Girls'}>
                  {item + ' Call Girls'}
                </Link>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default memo(SimilarCity);
