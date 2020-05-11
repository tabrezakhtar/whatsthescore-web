import React from 'react'
import { connect } from 'react-redux'
import ScoreBoard from '../scoreboard';

function Matches({matches}) {
  let message = '';
  if (!matches.completedMatches.length) {
    message = <h3>There are no completed matches.</h3>
  }
  return (
    <div className="matches">
      {message}
      <div className="scoreContainer">
        {
          matches.completedMatches.map(score => <ScoreBoard score={score} />)
        }
      </div>
    </div>
  )
}

const mapStateToProps = state => ({
  matches: state.matches
})

export default connect(mapStateToProps)(Matches)