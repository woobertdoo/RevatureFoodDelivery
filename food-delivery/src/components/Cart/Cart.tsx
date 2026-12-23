import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Dish } from '../Menu/menuTypes';
import { useCart } from './CartContext';
import './Cart.css';

const Cart: React.FC = () => {
  const { items, removeItem } = useCart();
  const navigate = useNavigate();

    // Group dishes by restaurant while preserving insertion order
    const grouped: Map<string, Dish[]> = new Map();
    const order: string[] = [];
    for (const dish of items) {
        const key = dish.restaurant || 'Uncategorized';
        if (!grouped.has(key)) {
            grouped.set(key, []);
            order.push(key);
        }
        grouped.get(key)!.push(dish);
    }

  const handleCheckout = () => {
    navigate('/checkout');
  };

    if (items.length === 0) {
        return (
            <div className="cart-container">
                <p className="cart-empty">Your cart is empty.</p>
            </div>
        );
    }

    return (
        <div className="cart-container">
            {order.map((restaurant) => (
                <div key={restaurant} className="cart-restaurant-group">
                    <h2 className="cart-restaurant-group__title">{restaurant}</h2>
                    {grouped.get(restaurant)!.map((dish) => (
                        <div key={dish.id} className="cart-item">
                            <img
                                className="cart-item__image"
                                src={dish.imageUrl || undefined}
                                alt={dish.name}
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                }}
                            />
                            <div className="cart-item__details">
                                <span className="cart-item__name">{dish.name}</span>
                                <span className="cart-item__price">${dish.price.toFixed(2)}</span>
                            </div>
                            <button
                                className="cart-item__delete"
                                onClick={() => removeItem(dish.id)}
                                aria-label={`Remove ${dish.name} from cart`}
                            >
                                &#x2715;
                            </button>
                        </div>
                    ))}
                </div>
            ))}
            <button className="cart-checkout-btn" onClick={handleCheckout}>
                Checkout
            </button>
        </div>
    );
};

export default Cart;
