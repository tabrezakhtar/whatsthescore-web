import deepFreeze from 'deep-freeze';
import game from '../whatsthescorelib/game';

export const initialState = {
  completedMatches: [],
  runningScore: game.getRunningScore()
}

export default function postReducer(state = initialState, action) {
  deepFreeze(initialState);

  switch (action.type) {
    case 'GET_MATCHES':
      return { ...state }
    case 'ADD_MATCH':
      return { 
        ...state,
        completedMatches: [...state.completedMatches, action.payload]
      }
    case 'UPDATE_RUNNING_SCORE':
      return {
        ...state, runningScore: action.payload
      }
    default:
      return state
  }
}
