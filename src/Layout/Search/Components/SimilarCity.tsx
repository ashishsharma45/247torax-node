import React, { memo } from 'react';
import Link from 'next/link';
import { Container } from 'react-bootstrap';

import { capitalize } from '@/utils/helpers';

function SimilarCity(props: any) {
  const { areaData, queryData } = props;
  return (
    areaData.city && (
      <Container className="local-area">
        <div className="local-area-title">
          <h2>Premium Call Girls Near Your City</h2>
        </div>
        <div className="local-area-listing">
          {queryData?.state && queryData?.state.toLowerCase() != areaData.state.toLowerCase() ? (
            <div className="area-box">
              <Link
                href={`/${queryData.category}/${areaData.state.toLowerCase()}`}
                title={areaData.state + 'Call Girls'}
              >
                {capitalize(areaData.state) + ' Call Girls'}
              </Link>
            </div>
          ) : null}

          {areaData.city.map((item: string, index: number) => (
            <div key={index} className="area-box">
              <Link href={`/${queryData.category}/${item.toLowerCase()}`} title={item + 'Call Girls'}>
                {item + ' Call Girls'}
              </Link>
            </div>
          ))}
        </div>
      </Container>
    )
  );
}

export default memo(SimilarCity);
