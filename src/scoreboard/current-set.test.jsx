import React from 'react';
import { render, screen } from '@testing-library/react';
import CurrentSet from './current-set';

test('displays the games for each player', () => {
  const score = {
    games: '3-2'
  }
  render(<CurrentSet games={score.games} />);

  expect(screen.getByText('3')).toBeInTheDocument();
  expect(screen.getByText('2')).toBeInTheDocument();
});