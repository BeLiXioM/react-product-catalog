import { useState, useEffect } from "react";
import type { Product } from "../types";
import { fetchProductById } from "../api/productApi";

export function useProduct(productId: number, isValidId: boolean){
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');

        useEffect(() => {
        if (!isValidId) {
          return;
        }
    
        const abortController = new AbortController();
    
        async function loadProduct() {
        setIsLoading(true);
        setError("");
    
        try {
            const data = await fetchProductById(
                productId,
                abortController.signal
            );
    
            if (!abortController.signal.aborted) {
                setProduct(data);
            }
        } catch {
            if (!abortController.signal.aborted) {
                setError("Не удалось загрузить товар");
            }
        } finally {
            if (!abortController.signal.aborted) {
                setIsLoading(false);
            }
        }
    }
     loadProduct();
    
        return () => {
            abortController.abort();
        };
    }, [productId, isValidId]);
    return {
        product,
        isLoading,
        error
    }
}