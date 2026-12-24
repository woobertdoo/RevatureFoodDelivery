import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { useAuth } from '../../context/AuthContext';
import './Checkout.css';

const Checkout: React.FC = () => {
  const { totalPrice, totalItemCount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleConfirmOrder = () => {
    setIsConfirmed(true);
  };

  const handleDismissConfirmation = () => {
    clearCart();
    navigate('/');
  };

  const handleGoBack = () => {
    navigate('/cart');
  };

  if (!user) {
    return (
      <div className="checkout-container">
        <p className="checkout-error">Please log in to proceed with checkout.</p>
      </div>
    );
  }

  if (isConfirmed) {
    return (
      <div className="checkout-container">
        <div className="checkout-confirmation">
          <h1 className="checkout-confirmation__title">Order Confirmed!</h1>
          <p className="checkout-confirmation__message">
            Thank you, {user.firstName}! Your order has been placed successfully.
          </p>
          <p className="checkout-confirmation__details">
            Delivered to: {user.firstName} {user.surname}<br />
            {user.address}
          </p>
          <button
            className="checkout-actions__btn checkout-actions__btn--primary"
            onClick={handleDismissConfirmation}
          >
            Dismiss
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h1 className="checkout-title">Checkout</h1>

      <div className="checkout-summary">
        <h2 className="checkout-summary__title">Order Summary</h2>
        <div className="checkout-summary__row">
          <span className="checkout-summary__label">Total Items:</span>
          <span className="checkout-summary__value">
            {totalItemCount} item{totalItemCount !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="checkout-summary__row checkout-summary__row--total">
          <span className="checkout-summary__label">Total Price:</span>
          <span className="checkout-summary__value checkout-summary__value--total">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="checkout-details">
        <div className="checkout-details__section">
          <h3 className="checkout-details__section-title">Delivery Information</h3>
          <p className="checkout-details__message">
            Delivering to: {user.firstName} {user.surname}
          </p>
          <p className="checkout-details__message">
            Delivering to: {user.address}
          </p>
        </div>

        <div className="checkout-details__section">
          <h3 className="checkout-details__section-title">Billing Information</h3>
          <p className="checkout-details__message">
            Billed to: {user.username}
          </p>
        </div>
      </div>

      <div className="checkout-actions">
        <button
          className="checkout-actions__btn checkout-actions__btn--secondary"
          onClick={handleGoBack}
        >
          Go Back
        </button>
        <button
          className="checkout-actions__btn checkout-actions__btn--primary"
          onClick={handleConfirmOrder}
        >
          Confirm Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;
