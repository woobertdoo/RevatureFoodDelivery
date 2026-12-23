import React from 'react';
import './App.css';
import MenuPage from './components/Menu/MenuPage';
import NotFound from './components/NotFound/NotFound';
import Restaurants from './components/Restaurants/Restaurants';
import Login from './components/Login/Login';
import Home from './components/Home/Home';
import { AuthProvider } from './context/AuthContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/restaurants" element={<Restaurants />} />
                    <Route path="/restaurant" element={<MenuPage />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
