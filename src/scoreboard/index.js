import React from 'react';
import Players from './players';
import Set from './set';

const ScoreBoard = ({score}) => {
  return (
    <div className="scoreboard">
      <Players />
      <Set games={score.games}/>
    </div>
  )
}

export default ScoreBoard;
