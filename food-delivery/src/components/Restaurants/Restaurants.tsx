import { useState } from "react";
import type { FC } from "react";
import RestaurantCard from "./RestaurantCard";
import { useRestaurants } from "./useRestaurants";
import "./Restaurants.css";

const Restaurants: FC = () => {
    const [search, setSearch] = useState("");
    const [cuisine, setCuisine] = useState("");
    const [minRating, setMinRating] = useState("");

    const filters = {
        q: search.trim(),
        cuisine,
        minRating: minRating === "" ? undefined : Number(minRating),
    };

    const hasFilters = Boolean(filters.q || cuisine || minRating);

    // Keep the full list for cuisine options, even when results are filtered.
    const allRestaurants = useRestaurants();
    const filteredRestaurants = useRestaurants(filters, hasFilters);
    const { restaurants, loading, error } = hasFilters
        ? filteredRestaurants
        : allRestaurants;

    const cuisines = Array.from(
        new Set(allRestaurants.restaurants.map((restaurant) => restaurant.cuisine))
    ).sort();

    function clearFilters() {
        setSearch("");
        setCuisine("");
        setMinRating("");
    }
    return (
        <main className="restaurants-page">
            <h1 className="restaurants-page__title">Restaurants</h1>

            <div className="restaurant-filters">
                <div className="restaurant-filters__field">
                    <label htmlFor="restaurant-search">Search restaurants</label>
                    <input
                        id="restaurant-search"
                        type="search"
                        placeholder="Enter a restaurant name"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <div className="restaurant-filters__field">
                    <label htmlFor="restaurant-cuisine">Cuisine</label>
                    <select
                        id="restaurant-cuisine"
                        value={cuisine}
                        onChange={(event) => setCuisine(event.target.value)}
                    >
                        <option value="">All cuisines</option>
                        {cuisines.map((option) => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                </div>
                <div className="restaurant-filters__field">
                    <label htmlFor="restaurant-rating">Minimum rating</label>
                    <select
                        id="restaurant-rating"
                        value={minRating}
                        onChange={(event) => setMinRating(event.target.value)}
                    >
                        <option value="">Any rating</option>
                        <option value="3">3.0 and above</option>
                        <option value="4">4.0 and above</option>
                        <option value="4.5">4.5 and above</option>
                    </select>
                </div>

                <button
                    className="restaurant-filters__clear"
                    type="button"
                    onClick={clearFilters}
                    disabled={!hasFilters}
                >
                    Clear filters
                </button>
            </div>

            {loading ? (
                <p role="status">Loading restaurants...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : restaurants.length === 0 ? (
                <p role="status">No restaurants found.</p>
            ) : (
                <ul className="restaurant-grid">
                    {restaurants.map((restaurant) => (
                        <li key={restaurant.id}>
                            <RestaurantCard restaurant={restaurant} />
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
};

export default Restaurants;