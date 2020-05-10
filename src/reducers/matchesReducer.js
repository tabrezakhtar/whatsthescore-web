export const initialState = {
  completedMatches: [],
}

export default function postReducer(state = initialState, action) {
  switch (action.type) {
    case 'GET_MATCHES':
      return { ...state }
    case 'ADD_MATCH':
      return { 
        ...state,
        completedMatches: [...state.completedMatches, action.payload]
      }
    default:
      return state
  }
}
