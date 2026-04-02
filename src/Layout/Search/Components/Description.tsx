import React, { memo } from 'react';

function Description(props: any) {
  const { descriptionData } = props;
  return (
    <div className="container">
      <div dangerouslySetInnerHTML={{ __html: descriptionData.description }} />
      <div dangerouslySetInnerHTML={{ __html: descriptionData.second_description }} />
    </div>
  );
}

export default memo(Description);
