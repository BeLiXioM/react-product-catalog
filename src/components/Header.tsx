import { useCart } from "../context/CartContext";

export function Header() {
    const { totalQuantity, totalPrice } = useCart();

    return (
        <header className="app-header">
            <div className="header-inner">
                <strong className="header-title">Каталог товаров</strong>

                <div className="header-cart">
                    <span className="cart-icon">🛒</span>
                    <span className="cart-count">{totalQuantity}</span>
                    <span className="cart-total">
                        {totalPrice.toFixed(2)} $
                    </span>
                </div>
            </div>
        </header>
    );
}