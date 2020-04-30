import React from 'react';
import score from '../whatsthescorelib/score';

const ScoreBoard = props => {
  return (
    <div>
      scoreboard
      {props.score.player1} - {props.score.player2}
    </div>
  )
}

export default ScoreBoard;
