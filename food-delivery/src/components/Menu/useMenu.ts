import { useEffect, useState } from 'react';
import { getMenu } from '../../services/menuService';
import type { Dish, DishFilters } from './menuTypes';

export function useMenu(filters: DishFilters = {}, restaurantId: string, enabled = true) {
    const { category, vegetarian } = filters;
    const [dishes, setDishes] = useState<Dish[]>([]);
    const [restaurantName, setRestaurantName] = useState<string>('');
    const [loading, setLoading] = useState(enabled);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!enabled) return;

        const controller = new AbortController();

        setLoading(true);
        setError(null);

        getMenu(restaurantId, controller.signal)
            .then((data) => {
                if (!controller.signal.aborted) {
                    setDishes(data.dishes);
                    setRestaurantName(data.restaurantName);
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setError('Unable to load dishes. Please try again later.');
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [category, vegetarian, restaurantId, enabled]);

    return { dishes, loading, error, restaurantName };
}
