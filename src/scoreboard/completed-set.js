import React from 'react';

function CompletedSet({set}) {
  let p1Score = 0;
  let p2Score = 0;
debugger;
  if (set) {
    p1Score = set.split('-')[0];
    p2Score = set.split('-')[1];
  }

  return (
    <div className="set set-completed">
      <div>
        {p1Score}
      </div>
      <div>
        {p2Score}
      </div>
    </div>
  )
}

export default CompletedSet;
