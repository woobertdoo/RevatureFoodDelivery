import React from 'react';
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.localStorage.clear();
  window.history.pushState({}, '', '/');
});

test('renders the home page', () => {
  render(<App />);
  const linkElement = screen.getByRole('link', { name: /view restaurants/i });
  expect(linkElement).toBeInTheDocument();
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
    expect(screen.getByRole('heading', { name: /welcome, demo/i }))
      .toBeInTheDocument();
  });

  const storedAuth = JSON.parse(
    window.localStorage.getItem('food-delivery-auth') ?? '{}',
  );
  expect(storedAuth.user).not.toHaveProperty('password');
});
