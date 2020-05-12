import React, {useEffect, useState} from "react";
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import game from './whatsthescorelib/game';
import ScoreBoard from './scoreboard';

function App({matches, dispatch, history}) {
  const [score, setScore] = useState(game.getRunningScore());

  let isMatchDone = '';
  if (score.sets && score.sets.length > 4) {
    isMatchDone = ' disabled';
  }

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

  function reset() {
    game.reset();
    setScore(game.getRunningScore());
  }

  function endMatch() {
    setScore(game.getRunningScore());
    dispatch({type: 'ADD_MATCH', payload: game.getRunningScore()});
    game.endGame();
    history.push('/matches');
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
      <div className="big-score">{score.player1} - {score.player2}</div>

      <div className="controls">
        <div className="controls__lhs">
          
        </div>
        
        <div className="controls__middle">
          <button disabled={isMatchDone} className="big-button" onClick={losePoint}>-</button>
          <button disabled={isMatchDone} className="big-button" onClick={winPoint}>+</button>
        </div>

        <div className="controls__rhs">
          <button className="small-button" onClick={undoPoint}>Undo Point</button>
          <button className="small-button" onClick={reset}>Reset</button>
          <button className="small-button" onClick={endMatch}>Finish match</button>
        </div>
      </div>

      <footer className="footer">
        <ScoreBoard score={score}/>
      </footer>
    </React.Fragment>
  );
};

const mapStateToProps = state => ({
  matches: state.matches
})

export default withRouter(connect(mapStateToProps)(App))

