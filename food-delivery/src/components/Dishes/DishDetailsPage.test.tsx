import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import DishDetailsPage from './DishDetailsPage';

const dish = {
  id: '1',
  name: 'Margherita Pizza',
  description: 'Tomato, mozzarella and basil',
  price: 11.5,
  imageUrl: 'https://placehold.co/320x240',
};

function mockFetch(status: number, body: unknown) {
  global.fetch = jest.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  }) as unknown as typeof fetch;
}

function renderPage(onAddToCart = jest.fn()) {
  render(
    <MemoryRouter initialEntries={['/restaurants/2/dishes/1']}>
      <Routes>
        <Route
          path="/restaurants/:restaurantId/dishes/:dishId"
          element={<DishDetailsPage onAddToCart={onAddToCart} />}
        />
      </Routes>
    </MemoryRouter>
  );
  return onAddToCart;
}

test('shows the dish after loading', async () => {
  mockFetch(200, dish);
  renderPage();
  expect(screen.getByText(/loading dish/i)).toBeInTheDocument();
  expect(await screen.findByRole('heading', { name: dish.name })).toBeInTheDocument();
  expect(screen.getByText('$11.50')).toBeInTheDocument();
});

test('adds the chosen quantity to the cart', async () => {
  mockFetch(200, dish);
  const onAddToCart = renderPage();
  fireEvent.click(await screen.findByRole('button', { name: /increase quantity/i }));
  fireEvent.click(screen.getByRole('button', { name: /add to cart/i }));
  expect(onAddToCart).toHaveBeenCalledWith(dish, 2);
  expect(await screen.findByRole('status')).toHaveTextContent('Added 2');
});

test('shows an error when the dish does not exist', async () => {
  mockFetch(404, {});
  renderPage();
  expect(await screen.findByRole('alert')).toHaveTextContent('Dish not found.');
});