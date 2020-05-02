import React from 'react';
import Players from './players';
import Set from './set';

const ScoreBoard = ({score}) => {
  debugger;
  return (
    <div className="scoreboard">
      <div className="scoreboard__running-score">{score.player1} - {score.player2}</div>
      <div style={{"display": "flex"}}>
        <Players />
        <Set games={score.games}/>
      </div>
    </div>
  )
}

export default ScoreBoard;
