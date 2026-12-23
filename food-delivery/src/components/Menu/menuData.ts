import type { Dish } from './menuTypes';

// Placeholder images: replace with your own photos.
const placeholder = (label: string) =>
    `https://placehold.co/600x450/2f4a3c/f4f7f2?text=${encodeURIComponent(label)}`;

export const dishes: Dish[] = [
    {
        id: 'burrata',
        restaurant: 'italodisco',
        name: 'Burrata and tomatoes',
        price: 14,
        category: 'appetizer',
        description: 'Creamy burrata with heirloom tomatoes, basil oil and grilled sourdough.',
        imageUrl: placeholder('Burrata'),
    },
    {
        id: 'risotto',
        restaurant: 'italodisco',
        name: 'Mushroom risotto',
        price: 21,
        category: 'pasta',
        description: 'Slow-stirred arborio rice with roasted mushrooms, thyme and aged parmesan.',
        imageUrl: placeholder('Risotto'),
    },
    {
        id: 'salmon',
        restaurant: 'italodisco',
        name: 'Seared salmon',
        price: 26,
        category: 'entree',
        description: 'Crisp-skinned salmon over lemon potatoes with charred green beans.',
        imageUrl: placeholder('Salmon'),
    },
    {
        id: 'tart',
        restaurant: 'italodisco',
        name: 'Dark chocolate tart',
        price: 10,
        category: 'dessert',
        description: 'A rich chocolate tart finished with sea salt and whipped cream.',
        imageUrl: placeholder('Tart'),
    },
];
