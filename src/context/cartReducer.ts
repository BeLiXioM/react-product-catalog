import type { Product } from "../types";
import type { CartItem } from "../types";

type CartAction =
  | { type: "add"; product: Product }
  | { type: "remove"; productId: number }
  | { type: "increase"; productId: number }
  | { type: "decrease"; productId: number };

export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
        if (action.type === "remove") {
         return items.filter(item => item.product.id !== action.productId);
        }

        if (action.type === "increase") {
             return items.map(item =>
            item.product.id === action.productId
            ?{ ...item, quantity: item.quantity + 1 }
             : item
            );
        }

        if (action.type === "decrease") {
            return items.flatMap(item => {
            if (item.product.id !== action.productId) return [item];
            if (item.quantity <= 1) return [];
            return [{ ...item, quantity: item.quantity - 1 }];
        });
        }

        const existingItem = items.find(item => item.product.id === action.product.id);
        if(existingItem){
            return items.map(item => {
                if (item.product.id === action.product.id){
                    return {...item, quantity: item.quantity + 1}
                }
                return item;
        });
        }
        return [...items, { product: action.product, quantity: 1 }];
    };
