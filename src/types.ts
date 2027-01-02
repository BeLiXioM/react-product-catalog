export type Product = {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    thumbnail: string;
}

export type ProductsResponse = {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}

export type Category = {
    slug: string;
    name: string;
    url: string;
}

  export const SORT_ORDERS = [
    "default",
    "price-asc",
    "price-desc",
    "title-asc",
    "title-desc"
] as const;

export type SortOrder = typeof SORT_ORDERS[number];

export type CartItem = {
    product: Product;
    quantity: number;
}

export type CartContextValue = {
    items: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    increaseQuantity: (productId: number) => void;
    decreaseQuantity: (productId: number) => void;
    totalQuantity: number;
    totalPrice: number;
}