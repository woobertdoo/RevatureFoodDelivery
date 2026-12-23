import React from 'react';
import './App.css';
import MenuPage from './components/Menu/MenuPage';
import NotFound from './components/NotFound/NotFound';
import Restaurants from './components/Restaurants/Restaurants';
import Login from './components/Login/Login';
import Home from './components/Home/Home';
import DishDetailsPage from './components/Dishes/DishDetailsPage';
import Cart from './components/Cart/Cart';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './components/Cart/CartContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dish } from './components/Menu/menuTypes';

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
                        element={<DishDetailsPage onAddToCart={() => {}} />}
                    />
                    <Route
                        path="/restaurant/:restaurantId/dishes/:dishId"
                        element={<DishDetailsPage onAddToCart={() => {}} />}
                    />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
