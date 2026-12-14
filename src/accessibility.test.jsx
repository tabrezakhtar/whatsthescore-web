import React from 'react';
import { render } from '@testing-library/react';
import axe from 'axe-core';
import moment from 'moment';
import { AppRaw } from './App';

test('home screen has no axe violations', async () => {
  const {container} = render(
    <AppRaw
      matches={{runningScore: {games: '0-0', player1: 0, player2: 0}}}
      stopWatch={{stopWatch: moment()}}
      dispatch={() => {}}
      history={{push: () => {}}}
    />
  );

  const results = await axe.run(container);
  expect(results.violations).toEqual([]);
});
