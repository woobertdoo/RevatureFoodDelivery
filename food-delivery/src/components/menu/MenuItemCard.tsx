import type { FC } from "react";
import "./MenuItemCard.css";
import type { Dish } from "./types";

interface MenuItemCardProps {
    dish: Dish;
}

const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
});

const MenuItemCard: FC<MenuItemCardProps> = ({ dish }: MenuItemCardProps) => {
    const { name, price, description, imageUrl } = dish;
    return (
        <article className="menu-item">
            <img
                className="menu-item__image"
                src={imageUrl}
                alt={name}
                loading="lazy"
            />
            <div className="menu-item__heading">
                <h2 className="menu-item__name">{name}</h2>
                <span className="menu-item__price">
                    {currency.format(price)}
                </span>
            </div>
            <p className="menu-item__description">{description}</p>
        </article>
    );
};

export default MenuItemCard;
