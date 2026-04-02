import React from 'react';

import CityForm from './CityForm';

function AddCity() {
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Add Front Page</h2>
          </div>
        </div>
      </div>
      <CityForm state={{}} />
    </div>
  );
}

export default AddCity;
