import type {Product, ProductsResponse} from "../types";

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {

        const response = await fetch("https://dummyjson.com/products", {signal});

        if (!response.ok){
            throw new Error("Ошибка запроса");
        }

        const data: ProductsResponse = await response.json();
        return data.products;
    
}