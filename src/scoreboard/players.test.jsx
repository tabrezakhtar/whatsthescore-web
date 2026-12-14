import React from 'react';
import { render, screen } from '@testing-library/react';
import Players from './players';

test('displays the players', () => {
  render(<Players />);

  expect(screen.getByText('Player1')).toBeInTheDocument();
  expect(screen.getByText('Player2')).toBeInTheDocument();
});