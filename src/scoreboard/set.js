import React from 'react';

const Set = ({games}) => {
  let p1Score = 0;
  let p2Score = 0;
debugger;
  if (games) {
    p1Score = games.split('-')[0];
    p2Score = games.split('-')[1];
  }

  return (
    <div className="set">
      <div>
        {p1Score}
      </div>
      <div>
        {p2Score}
      </div>
    </div>
  )
}

export default Set;
