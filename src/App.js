import React, {useEffect, useState} from "react";
import game from './whatsthescorelib/game';
import ScoreBoard from './scoreboard';

function App() {
  const [score, setScore] = useState(game.getRunningScore());
  console.log(game.getRunningScore());

  function winPoint() {
    game.winPoint();
    setScore(game.getRunningScore());
  }

  function losePoint() {
    game.losePoint();
    setScore(game.getRunningScore());
  }

  function undoPoint() {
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
        <div className="controls__lhs">
          
        </div>
        
        <div>
          <button className="big-button" onClick={losePoint}>-</button>
          <button className="big-button" onClick={winPoint}>+</button>
        </div>

        <div className="controls__rhs">
          <button className="small-button" onClick={undoPoint}>undo</button>
          <button className="small-button" onClick={undoPoint}>clear</button>
        </div>
      </div>

      <footer className="footer">
        <ScoreBoard score={score}/>
        {/* <div>Icons made by <a href="https://www.flaticon.com/authors/freepik" title="Freepik">Freepik</a> from <a href="https://www.flaticon.com/" title="Flaticon">www.flaticon.com</a></div> */}
      </footer>
    </div>
  );
};

export default App;
