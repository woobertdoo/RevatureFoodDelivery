import MenuItemCard from './MenuItemCard';
import { dishes as defaultDishes } from './menuData';
import type { Dish } from './menuTypes';
import './MenuPage.css';
import { FC } from 'react';

interface MenuPageProps {
    restaurantName?: string;
    dishes?: Dish[];
}

const MenuPage: FC<MenuPageProps> = ({
    restaurantName = 'The Garden Table',
    dishes = defaultDishes,
}: MenuPageProps) => {
    return (
        <main className="menu-page">
            <h1 className="menu-page__title">{restaurantName}</h1>
            {dishes.length === 0 ? (
                <p>The menu is being updated. Please ask your server.</p>
            ) : (
                <ul className="menu-grid">
                    {dishes.map((dish) => (
                        <li key={dish.id}>
                            <MenuItemCard dish={dish} />
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
};

export default MenuPage;
