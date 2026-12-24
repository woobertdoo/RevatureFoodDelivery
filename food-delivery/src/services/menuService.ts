import type { Restaurant } from '../components/Restaurants/restaurantTypes';
import type { Dish } from '../components/Menu/menuTypes';

const apiBaseUrl = (process.env.REACT_APP_API_BASE_URL ?? 'http://localhost:3001').replace(
    /\/$/,
    '',
);

export async function getMenu(
    restaurantId: string,
    signal?: AbortSignal,
): Promise<{ dishes: Dish[]; restaurantName: string }> {
    const restaurantResponse = await fetch(
        `${apiBaseUrl}/restaurants/${encodeURIComponent(restaurantId)}`,
        { signal },
    );

    if (!restaurantResponse.ok) {
        throw new Error(`Unable to load restaurant (HTTP ${restaurantResponse.status}).`);
    }

    const restaurant: Restaurant = await restaurantResponse.json();
    const params = new URLSearchParams({ restaurant: String(restaurant.id) });
    const dishesResponse = await fetch(`${apiBaseUrl}/dishes?${params}`, { signal });

    if (!dishesResponse.ok) {
        throw new Error(`Unable to load menu (HTTP ${dishesResponse.status}).`);
    }

    const dishes: Dish[] = await dishesResponse.json();

    if (!Array.isArray(dishes)) {
        throw new Error('The menu API returned an unexpected response.');
    }

    return { dishes, restaurantName: restaurant.name };
}
