import './App.css';
import MenuPage from './components/Menu/MenuPage';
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
import { dishes } from './components/Menu/menuData';
import Navigation from './components/Navigation/Navigation';

function App() {
  return (
    <AuthProvider>
      <CartProvider initialDishes={dishes}>
        <BrowserRouter>
          <Navigation />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/restaurants/:restaurantId" element={<MenuPage />} />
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
