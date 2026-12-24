import type {Product, ProductsResponse} from "../types";

export async function fetchProducts(query: string, signal?: AbortSignal): Promise<Product[]> {

        const cleanQuery = query.trim();   
        const params = new URLSearchParams({
            q: cleanQuery
        })    
        const url  = cleanQuery === "" ? "https://dummyjson.com/products" : `https://dummyjson.com/products/search?${params.toString()}`;
        const response = await fetch(url, {signal});

        if (!response.ok){
            throw new Error("Ошибка запроса");
        }

        const data: ProductsResponse = await response.json();
        return data.products;
    
}