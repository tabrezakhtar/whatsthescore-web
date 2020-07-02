import matchesReducer from './matchesReducer';

let initialState = null;

const dateBackup = Date.now;

beforeAll(() => {
  global.Date.now = jest.fn(() => 'test date');

  initialState = {
    completedMatches: [],
    runningScore: {
      player1: 0,
      player2: 0,
    },
    startTime: null,
  };
})

afterAll(() => {
  global.Date.now = dateBackup;
})

describe('matches reducer', () => {
  it('should return the initial state', () => {
    expect(matchesReducer(undefined, {})).toEqual(initialState);
  });

  it('should add a start date when a match is started', () => {
    const newState = {
      completedMatches: [],
      runningScore: {
        player1: 0,
        player2: 0,
      },
      startTime: 'test date'
    };

    const startAction = {
      type: 'START_MATCH'
    };

    expect(matchesReducer(initialState, startAction)).toEqual(newState);
  });

  it('should add the completed match to state and start and end times', () => {
    initialState.startTime = 'test start time';

    const newState = {
      completedMatches: [{score: '6-4', startTime: 'test start time', endTime: 'test date'}],
      runningScore: {
        player1: 0,
        player2: 0,
      },
      startTime: 'test start time'
    };

    const startAction = {
      type: 'ADD_MATCH', payload: {score: '6-4'}
    };

    expect(matchesReducer(initialState, startAction)).toEqual(newState);
  });
});
