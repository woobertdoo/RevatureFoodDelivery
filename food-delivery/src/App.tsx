import React from 'react';
import './App.css';
import MenuPage from './components/menu/MenuPage';
import NotFound from './components/NotFound/NotFound';
import Login from './components/Login/Login';
import Home from './components/Home/Home';
import DishDetailsPage from './components/Dishes/DishDetailsPage';
import { AuthProvider } from './context/AuthContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <AuthProvider>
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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;