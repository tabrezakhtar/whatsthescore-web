import React from 'react';
import { render, screen } from '@testing-library/react';
import ScoreBoard from './index';

test('displays score for each player', () => {
  const score = {
    games: '1-1'
  }
  render(<ScoreBoard score={score} />);

  expect(screen.getByText('Player1')).toBeInTheDocument();
  expect(screen.getByText('Player2')).toBeInTheDocument();
  expect(screen.getAllByText('1')).not.toHaveLength(0);
});

test('displays completed set along with the score', () => {
  const score = {
    games: '1-1',
    sets: ['6-1']
  }
  render(<ScoreBoard score={score} />);

  expect(screen.getByText('Player1')).toBeInTheDocument();
  expect(screen.getByText('Player2')).toBeInTheDocument();
  expect(screen.getByText('6')).toBeInTheDocument();
  expect(screen.getAllByText('1')).not.toHaveLength(0);
});