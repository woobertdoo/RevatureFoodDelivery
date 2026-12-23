import React from 'react';
import './App.css';
import MenuPage from './components/menu/MenuPage';
import NotFound from './components/NotFound/NotFound';
import Restaurants from './components/Restaurants/Restaurants';
import Login from './components/Login/Login';
import Home from './components/Home/Home';
import DishDetailsPage from './components/Dishes/DishDetailsPage';
import Cart from './components/Cart/Cart';
import Checkout from './components/Cart/Checkout';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './components/Cart/CartContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dish } from './components/menu/types';

const sampleDishes: Dish[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    price: 12.99,
    description: 'Classic Italian pizza with fresh mozzarella and basil.',
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=200&fit=crop',
    restaurant: 'Bella Italia',
  },
  {
    id: '2',
    name: 'Caesar Salad',
    price: 8.99,
    description: 'Crisp romaine with parmesan and croutons.',
    imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=200&h=200&fit=crop',
    restaurant: 'Bella Italia',
  },
  {
    id: '3',
    name: 'Truffle Burger',
    price: 16.99,
    description: 'Wagyu beef patty with truffle aioli.',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop',
    restaurant: 'Burger Joint',
  },
  {
    id: '4',
    name: 'Crispy Chicken Tenders',
    price: 11.49,
    description: 'Golden fried chicken with honey mustard.',
    imageUrl: '',
    restaurant: 'Burger Joint',
  },
  {
    id: '5',
    name: 'Chicken Katsu Curry',
    price: 14.99,
    description: 'Japanese-style curry with crispy chicken.',
    imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&h=200&fit=crop',
    restaurant: 'Sakura House',
  },
  {
    id: '6',
    name: 'Miso Ramen',
    price: 13.49,
    description: 'Rich miso broth with chashu pork and soft-boiled egg.',
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop',
    restaurant: 'Sakura House',
  },
  {
    id: '7',
    name: 'Gyoza',
    price: 7.99,
    description: 'Pan-fried pork dumplings.',
    imageUrl: 'not-a-valid-url',
    restaurant: 'Sakura House',
  },
];

function App() {
  return (
    <AuthProvider>
      <CartProvider initialDishes={sampleDishes}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/restaurants" element={<MenuPage />} />
            <Route path="/restaurant" element={<MenuPage />} />
            <Route
              path="/restaurants/:restaurantId/dishes/:dishId"
              element={<DishDetailsPage onAddToCart={() => { }} />}
            />
            <Route
              path="/restaurant/:restaurantId/dishes/:dishId"
              element={<DishDetailsPage onAddToCart={() => { }} />}
            />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;