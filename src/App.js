import React, {useEffect, useState} from "react";
import game from './whatsthescorelib/game';

const App = () => {
  const [score, setScore] = useState(JSON.stringify(game.getRunningScore()));

  const winPoint = () => {
    game.winPoint();
    setScore(JSON.stringify(game.getRunningScore()));
  }

  const losePoint = () => {
    game.losePoint();
    setScore(JSON.stringify(game.getRunningScore()));
  }

  const undoPoint = () => {
    game.undo();
    setScore(JSON.stringify(game.getRunningScore()));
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
    <React.Fragment>
      <div>whatsthescore</div>
      <div>{score}</div>

      <div>
        <button onClick={winPoint}>+</button>
        <button onClick={losePoint}>-</button>
        <button onClick={undoPoint}>undo</button>
      </div>
    </React.Fragment>
  );
};

export default App;
