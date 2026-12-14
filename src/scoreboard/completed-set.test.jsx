import React from 'react';
import { render, screen } from '@testing-library/react';
import CompletedSet from './completed-set';

test('display current running scorefor sets', () => {
  const set = '2-1';
  render(<CompletedSet set={set}/>);

  expect(screen.getByText('2')).toBeInTheDocument();
  expect(screen.getByText('1')).toBeInTheDocument();
});

test('if set won on tiebreak, display tiebreak score', () => {
  const score = {
    games: '7-6 (7-1)'
  }
  render(<CompletedSet set={score.games} />);

  expect(screen.getAllByText('7')).not.toHaveLength(0);
  expect(screen.getByText('1')).toBeInTheDocument();
});