import React from 'react';

import BlogsForm from './BlogsForm';

function AddBlog() {
  return (
    <div className={`cmnTable`}>
      <div className="cmnTableHeader">
        <div className="tableHeading row">
          <div className="col-md-8 ">
            <h2>Add Blog</h2>
          </div>
        </div>
      </div>
      <BlogsForm state={{}} />
    </div>
  );
}

export default AddBlog;
