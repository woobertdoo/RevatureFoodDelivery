import { useEffect, useState } from "react";
import { getRestaurants } from "./restaurantService";
import type { Restaurant, RestaurantFilters } from "./restaurantTypes";

export function useRestaurants(filters: RestaurantFilters = {}, enabled = true) {
    const { q, cuisine, minRating } = filters;
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [loading, setLoading] = useState(enabled);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!enabled) return;

        const controller = new AbortController();

        setLoading(true);
        setError(null);

        getRestaurants({ q, cuisine, minRating }, controller.signal)
            .then((data) => {
                if (!controller.signal.aborted) setRestaurants(data);
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setError("Unable to load restaurants. Please try again later.");
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [q, cuisine, minRating, enabled]);

    return { restaurants, loading, error };
}
