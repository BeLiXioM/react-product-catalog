import { useParams, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import type { Product } from "../types";
import { fetchProductById } from "../api/productApi";

function ProductPage(){
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');
    const productId = Number(id);
    const isValidId = Number.isInteger(productId) && productId > 0;
    const location = useLocation();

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

    return (
        <main className="product-page">
        <Link to={`/${location.search}`} className="back-link">
        ← Вернуться в каталог
        </Link>

        {!isValidId && <p>Некорректный ID товара</p>}
        {isValidId && isLoading && <p>Загрузка товара...</p>}
        {isValidId && !isLoading && error && (
        <p role="alert">{error}</p>
        )}
        {isValidId && !isLoading && !error && product && (
        <div className="product-details">
                <img
                    src={product.thumbnail}
                    alt={product.title}
                />

                <div className="product-info">
                    <h1>{product.title}</h1>
                    <p className="product-category">{product.category}</p>
                    <p className="product-description">{product.description}</p>
                    <p className="product-price">{product.price} $</p>
                </div>
            </div>
)}
        </main>
    );
}

export default ProductPage;