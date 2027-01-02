import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export function Header() {
    const { totalQuantity, totalPrice } = useCart();

    return (
        <header className="app-header">
            <div className="header-inner">
                <strong className="header-title">Каталог товаров</strong>

                <Link to="/cart" className="header-cart">
                    <span className="cart-icon">🛒</span>
                    <span className="cart-count">{totalQuantity}</span>
                    <span className="cart-total">
                        {totalPrice.toFixed(2)} $
                    </span>
                </Link>
            </div>
        </header>
    );
}