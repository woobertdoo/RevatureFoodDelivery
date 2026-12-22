export interface Dish {
    id: string;
    name: string;
    /** Price in US dollars */
    price: number;
    /** One sentence */
    description: string;
    imageUrl: string;
    /** Name of the restaurant this dish belongs to */
    restaurant?: string;
}