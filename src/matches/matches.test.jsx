import React from 'react';
import { render, screen } from '@testing-library/react';
import moment from 'moment'
import { MemoryRouter } from 'react-router-dom';
import {MatchesRaw} from './index';

test('when there are no completed matches', () => {
  const matches = {completedMatches: []};

  render(
    <MemoryRouter>
      <MatchesRaw matches={matches} />
    </MemoryRouter>
  );

  expect(screen.getByText('There are no completed matches.')).toBeInTheDocument();
});

test('when there is a completed match', () => {
  const startTime = moment();
  const endTime = moment().add(3, 'hours');
  const matches = {completedMatches: [ {startTime, endTime} ]};

  render(
    <MemoryRouter>
      <MatchesRaw matches={matches} />
    </MemoryRouter>
  );

  expect(screen.getByText(new Date(startTime).toDateString())).toBeInTheDocument();
  expect(screen.getByText(
    `${new Date(startTime).toLocaleTimeString()} to ${new Date(endTime).toLocaleTimeString()}`
  )).toBeInTheDocument();
  expect(screen.getByText('Player1')).toBeInTheDocument();
  expect(screen.getByText('Player2')).toBeInTheDocument();
});