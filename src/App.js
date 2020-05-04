import React, {useEffect, useState} from "react";
import game from './whatsthescorelib/game';
import ScoreBoard from './scoreboard';

const App = () => {
  const [score, setScore] = useState(game.getRunningScore());

  const winPoint = () => {
    game.winPoint();
    setScore(game.getRunningScore());
  }

  const losePoint = () => {
    game.losePoint();
    setScore(game.getRunningScore());
  }

  const undoPoint = () => {
    game.undo();
    setScore(game.getRunningScore());
  }

  async function fetchData() {
    //const response = await fetch("http://api.tvmaze.com/schedule/full");
    //const tvStuff = await response.json();
    //debugger;
    // res
    //   .json()
    //   .then(res => setPlanets(res))
    //   .catch(err => setErrors(err));
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="main">
      <div className="big-score">{score.player1} - {score.player2}</div>

      <div className="controls">
        <div></div>
        
        <div>
          <button className="big-button" onClick={losePoint}>-</button>
          <button className="big-button" onClick={winPoint}>+</button>
        </div>

        <div className="controls__rhs">
          <button className="small-button" onClick={undoPoint}>undo</button>
          <button className="small-button" onClick={undoPoint}>clear</button>
        </div>
      </div>
      
      <ScoreBoard score={score}/>
    </div>
  );
};

export default App;
