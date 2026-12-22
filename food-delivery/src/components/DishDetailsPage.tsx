import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Dish } from '../services/dishService';
import { useDish } from './useDish';

interface Props {
  onAddToCart: (dish: Dish, quantity: number) => void | Promise<void>;
}

function DishView({ dish, restaurantId, onAddToCart }: Props & { dish: Dish; restaurantId: string }) {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [adding, setAdding] = useState(false);

  const handleAdd = async () => {
    setAdding(true);
    setMessage('');
    try {
      await onAddToCart(dish, quantity);
      setMessage(`Added ${quantity} × ${dish.name} to your cart.`);
    } catch {
      setMessage('Could not add to cart. Please log in and try again.');
    } finally {
      setAdding(false);
    }
  };

  return (
    <main>
      <Link to={`/restaurants/${restaurantId}`}>← Back to menu</Link>
      <h1>{dish.name}</h1>
      <img src={dish.imageUrl} alt={dish.name} width={320} />
      <p>{dish.description}</p>
      <p>
        <strong>${dish.price.toFixed(2)}</strong>
      </p>

      <div>
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setQuantity((q) => q - 1)}
          disabled={quantity <= 1}
        >
          −
        </button>
        <span data-testid="quantity"> {quantity} </span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQuantity((q) => q + 1)}
          disabled={quantity >= 10}
        >
          +
        </button>
      </div>

      <button type="button" onClick={handleAdd} disabled={adding}>
        {adding ? 'Adding…' : 'Add to Cart'}
      </button>
      {message && <p role="status">{message}</p>}
    </main>
  );
}

export default function DishDetailsPage({ onAddToCart }: Props) {
  const { restaurantId = '', dishId = '' } = useParams();
  const { dish, error, loading } = useDish(dishId);

  if (loading) return <p>Loading dish…</p>;
  if (error || !dish) {
    return (
      <main>
        <p role="alert">{error}</p>
        <Link to={`/restaurants/${restaurantId}`}>Back to menu</Link>
      </main>
    );
  }

  return (
    <DishView key={dish.id} dish={dish} restaurantId={restaurantId} onAddToCart={onAddToCart} />
  );
}