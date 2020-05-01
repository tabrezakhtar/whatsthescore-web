import React from 'react';
import Players from './players';
import Set from './set';

const ScoreBoard = ({score}) => {
  debugger;
  return (
    <div className="scoreboard">
      <div className="scoreboard__running-score">{score.player1} - {score.player2}</div>  
      {JSON.stringify(score)}
      <Players />
      <Set games={score.games}/>
    </div>
  )
}

export default ScoreBoard;
