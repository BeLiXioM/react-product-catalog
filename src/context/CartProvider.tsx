import { useReducer } from "react";
import { cartReducer } from "./cartReducer";
import type { ReactNode } from "react";
import type { Product } from "../types";
import { CartContext } from "./CartContext";


type CartProviderProps = {
    children: ReactNode;
}

export function CartProvider(props: CartProviderProps){
    const [items, dispatch] = useReducer(cartReducer, []);
        
        function addToCart(product: Product): void {
        dispatch({ type: "add", product });
        }

        function removeFromCart(productId: number): void {
        dispatch({ type: "remove", productId });
        }

        function increaseQuantity(productId: number): void {
         dispatch({ type: "increase", productId });
        }

        function decreaseQuantity(productId: number): void {
        dispatch({ type: "decrease", productId });
        }

    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return (
    <CartContext.Provider value={{items, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, totalPrice, totalQuantity}}>
        {props.children}
    </CartContext.Provider>
    );
}