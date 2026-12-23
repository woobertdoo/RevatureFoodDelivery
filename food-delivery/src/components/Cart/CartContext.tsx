import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Dish } from '../Menu/menuTypes';

interface CartContextType {
    items: Dish[];
    addItem: (dish: Dish) => void;
    removeItem: (id: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
    initialDishes: Dish[];
    children: ReactNode;
}

const CartProvider: React.FC<CartProviderProps> = ({ initialDishes, children }) => {
    const [items, setItems] = useState<Dish[]>(initialDishes);

    const addItem = (dish: Dish) => {
        setItems((prev) => [...prev, dish]);
    };

    const removeItem = (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <CartContext.Provider value={{ items, addItem, removeItem }}>
            {children}
        </CartContext.Provider>
    );
};

const useCart = (): CartContextType => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export { CartContext, CartProvider, useCart };
