import React from 'react';

import Form from './FormPage';

function Add() {
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Add Products</h2>
          </div>
        </div>
      </div>
      <Form state={{}} />
    </div>
  );
}

export default Add;
