import { Link } from "react-router-dom";
import StatusPanel from "../components/StatusPanel.jsx";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice, getFinalPrice } from "../utils/productUtils.js";

function CartPage({ products, isLoading, error, reload }) {
  const { cartIds, addToCart, removeOne, clearCart } = useCart();

  if (isLoading || error)
    return (
      <section className="content-section">
        <h1>Корзина</h1>
        <StatusPanel isLoading={isLoading} error={error} onRetry={reload} />
      </section>
    );

  // Каждый ID показываем одной строкой, даже если его добавляли несколько раз.
  const uniqueIds = [...new Set(cartIds)];
  const items = uniqueIds
    .map((id) => {
      const product = products.find((drink) => drink.id === id);
      return {
        product,
        quantity: cartIds.filter((cartId) => cartId === id).length,
      };
    })
    .filter((item) => item.product);

  const total = items.reduce(
    (sum, item) => sum + getFinalPrice(item.product) * item.quantity,
    0,
  );

  return (
    <section className="content-section">
      <div className="page-heading">
        <p className="eyebrow">ВАШ ВЫБОР</p>
        <h1>Корзина</h1>
      </div>
      {items.length === 0 ? (
        <div className="empty-state">
          <p>Корзина пока пуста. Самое время выбрать что-нибудь вкусное!</p>
          <Link className="button button-primary" to="/catalog">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map(({ product, quantity }) => (
              <article className="cart-row" key={product.id}>
                <img
                  src={`${import.meta.env.BASE_URL}${product.image.replace(/^\//, "")}`}
                  alt={product.title}
                />
                <div className="cart-row-info">
                  <h2>
                    <Link to={`/catalog/${product.id}`}>{product.title}</Link>
                  </h2>
                  <p>{formatPrice(getFinalPrice(product))} / шт.</p>
                  <div
                    className="quantity-controls"
                    aria-label={`Количество товара ${product.title}`}
                  >
                    <button
                      type="button"
                      onClick={() => removeOne(product.id)}
                      aria-label={`Уменьшить количество ${product.title}`}
                    >
                      −
                    </button>
                    <span>{quantity} шт.</span>
                    <button
                      type="button"
                      disabled={!product.isAvailable}
                      onClick={() => addToCart(product.id)}
                      aria-label={`Увеличить количество ${product.title}`}
                    >
                      +
                    </button>
                  </div>
                </div>
                <strong className="row-total">
                  {formatPrice(getFinalPrice(product) * quantity)}
                </strong>
              </article>
            ))}
          </div>
          <aside className="cart-summary">
            <h2>Ваш заказ</h2>
            <p>
              Товаров: <strong>{cartIds.length}</strong>
            </p>
            <div className="cart-summary-total">
              <span>Итого</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <Link className="button button-primary" to="/order">
              Оформить заявку
            </Link>
            <button
              className="button button-outline"
              type="button"
              onClick={clearCart}
            >
              Очистить корзину
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}

export default CartPage;
