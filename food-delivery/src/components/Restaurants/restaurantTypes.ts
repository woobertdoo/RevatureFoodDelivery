export interface Restaurant {
    id: number | string;
    name: string;
    cuisine: string;
    rating: number;
    description?: string;
    imageUrl?: string;
}

export interface RestaurantFilters {
    q?: string;
    cuisine?: string;
    minRating?: number;
}
