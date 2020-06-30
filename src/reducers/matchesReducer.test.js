import matchesReducer from './matchesReducer';

describe('matches reducer', () => {
  it('should return the initial state', () => {
    const initialState = {
      completedMatches: [],
      runningScore: {
        player1: 0,
        player2: 0,
      },
      startTime: null,
    };

    expect(matchesReducer(undefined, {})).toEqual(initialState);
  });
});
