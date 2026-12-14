import React from 'react';
import { render } from '@testing-library/react';
import moment from 'moment';
import { AppRaw } from './App';

it('renders without crashing', () => {
  render(
    <AppRaw
      matches={{runningScore: {games: '0-0'}}}
      stopWatch={{stopWatch: moment()}}
      dispatch={() => {}}
      history={{push: () => {}}}
    />
  );
});
