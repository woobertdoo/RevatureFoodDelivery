import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders cart with checkout button', () => {
  render(<App />);
  const checkoutButton = screen.getByText('Checkout');
  expect(checkoutButton).toBeInTheDocument();
});
