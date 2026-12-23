import type { FC } from 'react';
import './MenuItemCard.css';
import type { Dish } from './menuTypes';
import { Link } from 'react-router-dom';

interface MenuItemCardProps {
    dish: Dish;
}

const currency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
});

const MenuItemCard: FC<MenuItemCardProps> = ({ dish }: MenuItemCardProps) => {
    const { name, price, description, imageUrl } = dish;
    const restaurantId = dish.restaurant ? dish.restaurant : 'none';
    const dishId = dish.id;
    return (
        <article className="menu-item">
            <Link to={`/restaurant/${restaurantId}/dishes/${dishId}`}>
                <img className="menu-item__image" src={imageUrl} alt={name} loading="lazy" />
            </Link>
            <div className="menu-item__heading">
                <h2 className="menu-item__name">{name}</h2>
                <span className="menu-item__price">{currency.format(price)}</span>
            </div>
            <p className="menu-item__description">{description}</p>
        </article>
    );
};

export default MenuItemCard;
