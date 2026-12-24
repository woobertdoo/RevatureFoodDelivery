import MenuItemCard from './MenuItemCard';
import { useState, useEffect } from 'react';
import type { Dish } from './menuTypes';
import './MenuPage.css';
import { FC } from 'react';
import { useParams } from 'react-router-dom';
import { useMenu } from './useMenu';

interface MenuPageProps {
    restaurantName?: string;
}

const MenuPage: FC<MenuPageProps> = ({}: MenuPageProps) => {
    const { restaurantId } = useParams<{ restaurantId: string }>();
    const { dishes, restaurantName } = useMenu({}, restaurantId as string);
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
