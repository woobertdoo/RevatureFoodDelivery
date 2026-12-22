export interface Dish {
    id: string;
    restaurant?: string;
    name: string;
    /** Price in US dollars */
    price: number;
    /** One sentence */
    description: string;
    imageUrl: string;
}
