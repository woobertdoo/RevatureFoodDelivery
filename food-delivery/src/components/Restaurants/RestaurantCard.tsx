import type { FC } from "react";
import { Link } from "react-router-dom";
import type { Restaurant } from "./restaurantTypes";
import "./RestaurantCard.css";

interface RestaurantCardProps {
restaurant: Restaurant;
}

const RestaurantCard: FC<RestaurantCardProps> = ({ restaurant }) => {
    const { id, name, cuisine, rating, description, imageUrl } = restaurant;

    return (
        <article className="restaurant-card">
            {imageUrl && (
                <img
                    className="restaurant-card__image"
                    src={imageUrl}
                    alt={name}
                    loading="lazy"
                />
            )}
            <div className="restaurant-card__heading">
                <h2 className="restaurant-card__name">{name}</h2>
                <span className="restaurant-card__rating">
                    <span aria-hidden="true">★ </span>
                    {rating.toFixed(1)} / 5
                </span>
            </div>
            <p className="restaurant-card__cuisine">{cuisine}</p>
            {description && (
                <p className="restaurant-card__description">{description}</p>
            )}
            <Link
                className="restaurant-card__link"
                to={`/restaurants/${encodeURIComponent(String(id))}`}
                aria-label={`View menu for ${name}`}
            >
                View Menu
            </Link>
        </article>
    );
};

export default RestaurantCard;
