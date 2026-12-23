export interface Dish {
    id: string;
    name: string;
    /** Price in US dollars */
    price: number;
    /** One sentence */
    description: string;
    category: string;
    imageUrl: string;
    restaurant?: string;
}
