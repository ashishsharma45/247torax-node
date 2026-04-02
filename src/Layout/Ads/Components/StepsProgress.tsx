import React, { memo } from 'react';

interface PROPS {
  current: number;
  type: string;
}
function StepsProgress({ current, type }: PROPS) {
  return (
    <>
      <div className="post-progress-bar">
        <div
          className={`personal post-progress ${type == 'free' && 'post-progress-free'}  ${
            current == 1 || current == 2 || current == 3 || current == 4 ? 'active' : ''
          }`}
        >
          <h4>Ad Detail</h4>
        </div>
        <div
          className={`photo post-progress ${type == 'free' && 'post-progress-free'}  ${current >= 2 ? 'active' : ''}`}
        >
          <h4>Your Gallery</h4>
        </div>
        {type == 'paid' && (
          <div className={`plan post-progress  ${current >= 3 ? 'active' : ''}`}>
            <h4>Select Plan</h4>
          </div>
        )}

        <div
          className={`thanks post-progress ${type == 'free' && 'post-progress-free'}  ${current >= 4 ? 'active' : ''}`}
        >
          <h4>Thank You</h4>
        </div>
      </div>
    </>
  );
}
export default memo(StepsProgress);
