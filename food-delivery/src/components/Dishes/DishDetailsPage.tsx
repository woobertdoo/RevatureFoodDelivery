import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Dish } from '../../services/dishService';
import { useDish } from './useDish';
import '../Menu/MenuPage.css';
import './DishDetailsPage.css';

interface Props {
    onAddToCart: (dish: Dish, quantity: number) => void | Promise<void>;
}

function DishView({
    dish,
    restaurantId,
    onAddToCart,
}: Props & { dish: Dish; restaurantId: string }) {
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
        <main className="menu-page dish-page">
            <div className="dish-details">
                <Link className="dish-details__back" to="/restaurants">← Back to menu</Link>
                <h1 className="menu-page__title dish-details__title">{dish.name}</h1>
                <img
                    className="menu-item__image dish-details__image"
                    src={dish.imageUrl}
                    alt={dish.name}
                />

                <div className="dish-details__info">
                    <p className="menu-item__description">{dish.description}</p>
                    <p className="menu-item__price">${dish.price.toFixed(2)}</p>

                    <p>
                        <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => setQuantity((q) => q - 1)}
                            disabled={quantity <= 1}
                        >
                            −
                        </button>
                        <span> {quantity} </span>
                        <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => setQuantity((q) => q + 1)}
                            disabled={quantity >= 10}
                        >
                            +
                        </button>
                    </p>

                    <button type="button" onClick={handleAdd} disabled={adding}>
                        {adding ? 'Adding…' : 'Add to Cart'}
                    </button>
                    {message && <p role="status">{message}</p>}
                </div>
            </div>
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
