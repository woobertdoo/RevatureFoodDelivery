import type { Restaurant, RestaurantFilters } from "./restaurantTypes";

// Mock API is the default while the Spring Boot backend is in development.
const useMockApi = process.env.REACT_APP_USE_MOCK_API !== "false";
const apiBaseUrl = (
    process.env.REACT_APP_API_BASE_URL ??
    (useMockApi ? "http://localhost:3001" : "http://localhost:8080/api")
).replace(/\/$/, "");

function filterRestaurants(
    restaurants: Restaurant[],
    filters: RestaurantFilters
): Restaurant[] {
    const query = (filters.q ?? "").trim().toLowerCase();
    const cuisine = (filters.cuisine ?? "").trim().toLowerCase();

    return restaurants.filter((restaurant) =>
        restaurant.name.toLowerCase().includes(query) &&
        (!cuisine || restaurant.cuisine.toLowerCase() === cuisine) &&
        (filters.minRating === undefined || restaurant.rating >= filters.minRating)
    );
}

export async function getRestaurants(
    filters: RestaurantFilters = {},
    signal?: AbortSignal
): Promise<Restaurant[]> {
    const params = new URLSearchParams();

    // The Spring Boot endpoint accepts these exact query parameters.
    // For json-server, filter locally to avoid version-specific query syntax.
    if (!useMockApi) {
        if (filters.q?.trim()) params.set("q", filters.q.trim());
        if (filters.cuisine) params.set("cuisine", filters.cuisine);
        if (filters.minRating !== undefined) {
            params.set("minRating", String(filters.minRating));
        }
    }

    const query = params.toString();
    const response = await fetch(
        `${apiBaseUrl}/restaurants${query ? "?" + query : ""}`,
        { signal }
    );

    if (!response.ok) {
        throw new Error(`Unable to load restaurants (HTTP ${response.status}).`);
    }

    const restaurants: Restaurant[] = await response.json();

    if (!Array.isArray(restaurants)) {
        throw new Error("The restaurant API returned an unexpected response.");
    }

    return useMockApi ? filterRestaurants(restaurants, filters) : restaurants;
}
