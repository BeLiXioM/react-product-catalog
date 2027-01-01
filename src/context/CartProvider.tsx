import { useState } from "react";
import type { ReactNode } from "react";
import type { CartItem, Product } from "../types";
import { CartContext } from "./CartContext";


type CartProviderProps = {
    children: ReactNode;
}

export function CartProvider(props: CartProviderProps){
    const [items, setItems] = useState<CartItem[]>([]);

    function addToCart(product: Product): void {
    setItems(previousItems => {
        const existingItem = previousItems.find(item => item.product.id === product.id);
        if(existingItem){
            return previousItems.map(item => {
                if (item.product.id === product.id){
                    return {...item, quantity: item.quantity + 1}
                }
                return item;
            });
        }
        return [...previousItems, { product, quantity: 1}];
    });
}
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return (
    <CartContext.Provider value={{items, addToCart, totalPrice, totalQuantity}}>
        {props.children}
    </CartContext.Provider>
    );
}