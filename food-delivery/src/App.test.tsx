import React from 'react';
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import App from './App';

test('renders cart with checkout button', () => {
  render(<App />);
  const checkoutButton = screen.getByText('Checkout');
  expect(checkoutButton).toBeInTheDocument();
});

test('renders the persistent navigation without a home-page login link', () => {
  window.history.pushState({}, '', '/');
  render(<App />);

  const navigation = screen.getByRole('navigation', {
    name: /primary navigation/i,
  });
  expect(within(navigation).getByRole('link', { name: 'Home' }))
    .toHaveAttribute('href', '/');
  expect(within(navigation).getByRole('link', { name: 'Login' }))
    .toHaveAttribute('href', '/login');

  expect(within(screen.getByRole('main')).queryByRole('link', {
    name: /login/i,
  })).not.toBeInTheDocument();
});

test('shows validation errors for an empty login', () => {
  window.history.pushState({}, '', '/login');
  render(<App />);

  fireEvent.submit(screen.getByRole('button', { name: /login/i }));

  expect(screen.getByRole('alert')).toHaveTextContent(
    'Username and password are required.',
  );
});

test('redirects to home and persists auth without a password', async () => {
  window.history.pushState({}, '', '/login');
  render(<App />);

  fireEvent.change(screen.getByLabelText(/username/i), {
    target: { value: 'demo-user' },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'secret' },
  });
  fireEvent.submit(screen.getByRole('button', { name: /login/i }));

  await waitFor(() => {
    expect(screen.getByRole('heading', { name: /welcome.*demo/i }))
      .toBeInTheDocument();
  });

  const storedAuth = JSON.parse(
    window.localStorage.getItem('food-delivery-auth') ?? '{}',
  );
  expect(storedAuth.user).not.toHaveProperty('password');
});
