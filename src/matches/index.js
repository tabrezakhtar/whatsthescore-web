import React from 'react'
import { connect } from 'react-redux'

function Matches({matches}) {
  return (
    <div className="matches">
      <p className="description">
        Completed Matches
      </p>

      <ul>
        {
          matches.completedMatches.map(m => <li>{JSON.stringify(m)}</li>)
        }
      </ul>
    </div>
  )
}

const mapStateToProps = state => ({
  matches: state.matches
})

export default connect(mapStateToProps)(Matches)