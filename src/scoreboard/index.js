import React from 'react';
import Players from './players';
import Set from './set';

function ScoreBoard({score}) {
  return (
    <div className="scoreboard">
      <Players />
      <Set games={score.games}/>
      <Set games={score.games}/>
      <Set games={score.games}/>
    </div>
  )
}

export default ScoreBoard;
