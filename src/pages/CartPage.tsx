import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, increaseQuantity, decreaseQuantity, totalPrice } = useCart();

  return (
    <main className="catalog">
      <Link to="/" className="back-link">
        ← В каталог
      </Link>

      <h1>Корзина</h1>

      {items.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-item">
                <h2>{product.title}</h2>
                <p>Количество: {quantity}</p>
                <p>Стоимость: {(product.price * quantity).toFixed(2)} $</p>
                <div className="cart-actions">
                <button
                    type="button"
                    aria-label={`Уменьшить количество: ${product.title}`}
                    onClick={() => decreaseQuantity(product.id)}
                >
                    −
                </button>
                <button
                    type="button"
                    aria-label={`Увеличить количество: ${product.title}`}
                    onClick={() => increaseQuantity(product.id)}
                >
                    +
                </button>
                <button type="button" onClick={() => removeFromCart(product.id)}>
                    Удалить
                </button>
                </div>
              </li>
            ))}
          </ul>

          <p className="cart-total-summary">Итого: {totalPrice.toFixed(2)} $</p>
        </>
      )}
    </main>
  );
}