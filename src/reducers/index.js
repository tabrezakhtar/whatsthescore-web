import { combineReducers } from 'redux'

import matchesReducer from './matchesReducer'
import stopWatchReducer from './stopWatchReducer'

const rootReducer = combineReducers({
  matches: matchesReducer,
  stopWatch: stopWatchReducer
})

export default rootReducer
