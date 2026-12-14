import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom'
import { MenuRaw } from './index';

test('when the burger menu is not selected', () => {
  render(
    <MemoryRouter>
      <MenuRaw selected={false} />
    </MemoryRouter>
  );

  expect(screen.queryByRole('link', {name: 'Home'})).not.toBeInTheDocument();
});

test('when the burger menu is selected', () => {
  render(
    <MemoryRouter>
      <MenuRaw selected={{selected: true}} />
    </MemoryRouter>
  );

  expect(screen.getByRole('link', {name: 'Home'})).toBeInTheDocument();
  expect(screen.getByRole('link', {name: 'Matches'})).toBeInTheDocument();
  expect(screen.getByRole('link', {name: 'About'})).toBeInTheDocument();
});