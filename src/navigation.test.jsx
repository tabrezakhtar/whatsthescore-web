import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MatchesRaw } from './matches';
import NotFound from './not-found';

test('match history provides new match and home navigation', () => {
  render(
    <MemoryRouter>
      <MatchesRaw matches={{completedMatches: []}} />
    </MemoryRouter>
  );

  expect(screen.getByRole('link', {name: 'New match'})).toHaveAttribute('href', '/');
  expect(screen.getByRole('link', {name: 'Home'})).toHaveAttribute('href', '/');
});

test('unknown route provides a home action', () => {
  render(
    <MemoryRouter initialEntries={['/missing']}>
      <NotFound />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', {name: 'Page not found'})).toBeInTheDocument();
  expect(screen.getByRole('link', {name: 'Return home'})).toHaveAttribute('href', '/');
});
