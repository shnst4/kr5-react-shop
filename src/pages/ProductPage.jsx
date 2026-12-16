import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi.js";
import { useCart } from "../context/CartContext.jsx";
import {
  formatPrice,
  getCategoryLabel,
  getFinalPrice,
} from "../utils/productUtils.js";

function ProductPage() {
  const { productId } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setIsLoading(true);
      setError("");
      setProduct(null);

      try {
        const found = await getProductById(productId, controller.signal);

        if (!controller.signal.aborted) {
          setProduct(found);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message || "Не удалось загрузить напиток.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => controller.abort();
  }, [productId, retry]);

  if (isLoading) {
    return (
      <div className="content-section status-panel" role="status">
        Загружаем информацию о напитке...
      </div>
    );
  }

  if (error) {
    return (
      <section
        className="content-section status-panel status-error"
        role="alert"
      >
        <p>{error}</p>

        <button
          className="button button-outline"
          type="button"
          onClick={() => setRetry((n) => n + 1)}
        >
          Повторить
        </button>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="content-section empty-state">
        <h1>Товар не найден</h1>
        <p>Напитка с таким идентификатором в нашем каталоге нет.</p>

        <Link className="button button-primary" to="/catalog">
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="content-section">
      <Link className="back-link" to="/catalog">
        ← Назад в каталог
      </Link>

      <div className="product-detail">
        <div className="detail-photo">
          <img
            src={`${import.meta.env.BASE_URL}${product.image.replace(/^\//, "")}`}
            alt={product.title}
          />
        </div>

        <div className="detail-info">
          <p className="eyebrow">{getCategoryLabel(product.category)}</p>

          <h1>{product.title}</h1>

          <p className="detail-description">{product.description}</p>

          <p className="detail-feature">
            Особенность: необычное сочетание вкусов
          </p>

          <p
            className={`availability ${
              product.isAvailable ? "available" : "unavailable"
            }`}
          >
            {product.isAvailable ? "В наличии" : "Нет в наличии"}
          </p>

          <div className="detail-price">
            {product.discountPercent > 0 && (
              <del>{formatPrice(product.price)}</del>
            )}

            <strong>{formatPrice(getFinalPrice(product))}</strong>
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className="button button-primary"
              disabled={!product.isAvailable}
              onClick={() => addToCart(product.id)}
            >
              Добавить в корзину
            </button>

            <Link
              to={`/order?product=${product.id}`}
              className="button button-outline"
            >
              Оставить заявку
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductPage;
