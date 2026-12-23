import React from 'react';
import logo from './logo.svg';
import './App.css';
import MenuPage from './components/menu/MenuPage';
import NotFound from './components/NotFound/NotFound';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/restaurant">View Menu</Link>
                <Routes>
                    <Route path="/restaurant" element={<MenuPage />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </nav>
        </BrowserRouter>
    );
}

export default App;
