import React from 'react';

import AdsForm from './AdsForm';

function AddAds() {
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Add Ads</h2>
          </div>
        </div>
      </div>
      <AdsForm state={{}} />
    </div>
  );
}

export default AddAds;
