import { useState, useEffect } from "react";
import type { SortOrder, Product} from "../types";
import { fetchProducts } from "../api/productApi";

export function useProducts(query: string, selectedCategory: string, sortOrder: SortOrder, limit: number, skip: number) {
 
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [total, setTotal] = useState(0);

  useEffect(() => {
      const controller = new AbortController();
      async function loadProducts() {
        setError("");
        setIsLoading(true);
        try{
        const res = await fetchProducts(query, selectedCategory, sortOrder, limit, skip, controller.signal); 
        if (!controller.signal.aborted) {
          setProducts(res.products);
          setTotal(res.total);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Не удалось загрузить товары");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }
  
    const timer = setTimeout(() => {
      loadProducts()
    }, 500);
  
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, selectedCategory, sortOrder, skip, limit]);
  return {
    products,
    isLoading,
    error,
    total
  }
}