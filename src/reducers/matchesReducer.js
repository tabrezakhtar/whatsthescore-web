import deepFreeze from 'deep-freeze';

export const initialState = {
  completedMatches: [],
  runningScore: {
    player1: 0,
    player2: 0
  }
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
    case 'FINISH_MATCH':
      return {
        ...state,
        runningScore: {
          player1: 0,
          player2: 0
        }
      }
    default:
      return state
  }
}
