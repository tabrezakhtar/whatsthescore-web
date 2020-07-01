import matchesReducer from './matchesReducer';

const initialState = {
  completedMatches: [],
  runningScore: {
    player1: 0,
    player2: 0,
  },
  startTime: null,
};

const dateBackup = Date.now;

beforeAll(() => {
  global.Date.now = jest.fn(() => new Date('2020-07-01T16:00:30Z').toDateString())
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
      startTime: 'Wed Jul 01 2020'
    };

    const startAction = {
      type: 'START_MATCH'
    };

    expect(matchesReducer(initialState, startAction)).toEqual(newState);
  });
});
