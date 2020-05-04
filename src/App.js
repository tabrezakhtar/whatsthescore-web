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
    debugger;
    console.log(game.getRunningScore());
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
        <button className="button" onClick={losePoint}>-</button>
        <button className="button" onClick={winPoint}>+</button>
        <button className="button" onClick={undoPoint}>undo</button>
        <button className="button" onClick={undoPoint}>clear</button>
      </div>
      
      <ScoreBoard score={score}/>
    </div>
  );
};

export default App;
