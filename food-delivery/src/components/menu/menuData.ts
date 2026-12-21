import type { Dish } from "./types";

// Placeholder images: replace with your own photos.
const placeholder = (label: string) =>
    `https://placehold.co/600x450/2f4a3c/f4f7f2?text=${encodeURIComponent(label)}`;

export const dishes: Dish[] = [
    {
        id: "burrata",
        name: "Burrata and tomatoes",
        price: 14,
        description:
            "Creamy burrata with heirloom tomatoes, basil oil and grilled sourdough.",
        imageUrl: placeholder("Burrata"),
    },
    {
        id: "risotto",
        name: "Mushroom risotto",
        price: 21,
        description:
            "Slow-stirred arborio rice with roasted mushrooms, thyme and aged parmesan.",
        imageUrl: placeholder("Risotto"),
    },
    {
        id: "salmon",
        name: "Seared salmon",
        price: 26,
        description:
            "Crisp-skinned salmon over lemon potatoes with charred green beans.",
        imageUrl: placeholder("Salmon"),
    },
    {
        id: "tart",
        name: "Dark chocolate tart",
        price: 10,
        description:
            "A rich chocolate tart finished with sea salt and whipped cream.",
        imageUrl: placeholder("Tart"),
    },
];
