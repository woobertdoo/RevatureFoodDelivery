import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DishDetailsPage from './components/DishDetailsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/restaurants/:restaurantId/dishes/:dishId"
          element={<DishDetailsPage onAddToCart={() => {}} />}
        />
      </Routes>
    </BrowserRouter>
  );
}