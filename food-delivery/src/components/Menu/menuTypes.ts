export interface Dish {
    id: string;
    name: string;
    /** Price in US dollars */
    price: number;
    /** One sentence */
    description: string;
    category: string;
    vegetarian?: boolean;
    imageUrl: string;
    restaurant?: string;
}

export interface DishFilters {
    category?: string;
    vegetarian?: boolean;
}
