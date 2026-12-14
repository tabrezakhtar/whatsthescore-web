import React from 'react';
import { render, screen } from '@testing-library/react';
import About from './index';

test('about page', () => {
  render(<About />);

  expect(screen.getByText('A simple score keeper app for forgetful tennis players!')).toBeInTheDocument();
  expect(screen.getByText('Built with React and MUI.')).toBeInTheDocument();
  expect(screen.getByRole('link', {name: 'Freepik'})).toHaveAttribute('href', 'https://www.flaticon.com/authors/freepik');
  expect(screen.getByRole('link', {name: 'Roboto'})).toHaveAttribute('href', 'https://fonts.google.com/specimen/Roboto');
});