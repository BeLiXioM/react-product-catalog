import { useParams, Link, useLocation } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";

function ProductPage(){
    const { id } = useParams();
    const productId = Number(id);
    const isValidId = Number.isInteger(productId) && productId > 0;
    const {product, isLoading, error} = useProduct(productId, isValidId);
    const location = useLocation();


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