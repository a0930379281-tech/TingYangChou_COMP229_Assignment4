
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './Home';

describe('Portfolio home page', () => {
  it('displays the portfolio owner and project navigation', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', {
        name: /Ting-Yang Chou/i
      })
    ).toBeTruthy();

    expect(
      screen.getByRole('link', {
        name: /View My Projects/i
      }).getAttribute('href')
    ).toBe('/projects');
  });
});
