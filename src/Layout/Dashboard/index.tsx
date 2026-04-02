import React, { memo } from 'react';

import AdsCounter from './Components/AdsCounter';

function index() {
  return (
    <div className="container-fluid">
      <AdsCounter />
    </div>
  );
}

export default memo(index);
