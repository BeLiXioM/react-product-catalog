import type {Product, ProductsResponse} from "../types";
import type { Category } from "../types";

export async function fetchProducts(query: string, category: string, signal?: AbortSignal): Promise<Product[]> {

        const cleanQuery = query.trim();   
        const params = new URLSearchParams({
            q: cleanQuery,
            limit: "0"
        })    
        const url = cleanQuery !== ""
    ? `https://dummyjson.com/products/search?${params.toString()}`
    : category !== "all"
    ? `https://dummyjson.com/products/category/${category}`
    : "https://dummyjson.com/products";
        const response = await fetch(url, {signal});

        if (!response.ok){
            throw new Error("Ошибка запроса");
        }

        const data: ProductsResponse = await response.json();
        if (cleanQuery !== "" && category !== "all"){
            return data.products.filter(product => product.category === category)
        }
        return data.products;
    
}

export async function fetchCategories(signal?: AbortSignal): Promise<Category[]>{
    const url = "https://dummyjson.com/products/categories";
    const response = await fetch(url, {signal});

    if (!response.ok){
        throw new Error("Не удалось загрузить категории")
    }

    const data: Category[] = await response.json();
    return data;
}