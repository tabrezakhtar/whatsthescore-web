import React from 'react';
import { vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HamburgerRaw } from './hamburger';

describe ('when the burger menu is not selected', () => {
  test('the menu displays a burger icon', () => {
    render(<HamburgerRaw selected={false} toggleMenu={() => {}} />);
  
    expect(screen.getByRole('button', {name: 'open navigation menu'})).toBeInTheDocument();
  });
});

describe ('when the burger menu is selected', () => {
  test('the menu displays a close icon', () => {
    render(<HamburgerRaw selected={{selected: true}} toggleMenu={() => {}} />);
  
    expect(screen.getByRole('button', {name: 'close navigation menu'})).toBeInTheDocument();
  });
});

describe ('when the burger menu is clicked', () => {
  test('the toggleMenu function is called', () => {
    const toggleMenuMock = vi.fn();

    render(<HamburgerRaw selected={false} toggleMenu={toggleMenuMock}/>);
    fireEvent.click(screen.getByRole('button', {name: 'open navigation menu'}));
  
    expect(toggleMenuMock).toHaveBeenCalledWith(true);
  });
});