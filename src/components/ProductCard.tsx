import { Link } from "react-router-dom";
import type { Product } from "../types";
import { useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

type ProductCardProps = {
    product: Product;
}

export function ProductCard(props: ProductCardProps){
    const location = useLocation();
    const { addToCart } = useCart();
return (
    <li className="product-card">
        <img src={props.product.thumbnail} alt={props.product.title} loading="lazy"></img>
        <h2>{props.product.title}</h2>
        <p className="product-category">{props.product.category}</p>
        <p className="product-description">{props.product.description}</p>
        <p className="product-price">{props.product.price} $</p>
        <Link to={`/products/${props.product.id}${location.search}`}  >Подробнее</Link>
        <button onClick={() => addToCart(props.product)}>В корзину</button>
    </li>
)
}