import { useState } from "react";
import { Link } from "react-router-dom";
import FavoritePopup from "./FavoritePopup.jsx";

import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";

import {
  formatPrice,
  getCategoryLabel,
  getFinalPrice,
} from "../utils/productUtils.js";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const favorite = isFavorite(product.id);
  const finalPrice = getFinalPrice(product);

  function handleFavoriteClick() {
    toggleFavorite(product.id);

    if (!favorite) {
      setIsPopupOpen(true);
    }
  }

  return (
    <>
      <article className="product-card">
        <Link
          to={`/catalog/${product.id}`}
          className="product-image-link"
          aria-label={`Подробнее: ${product.title}`}
        >
          <img
            className="product-image"
            src={`${import.meta.env.BASE_URL}${product.image.replace(/^\//, "")}`}
            alt={product.title}
            loading="lazy"
          />
        </Link>

        <button
          type="button"
          className={`favorite-toggle ${favorite ? "is-favorite" : ""}`}
          onClick={handleFavoriteClick}
          aria-pressed={favorite}
          aria-label={
            favorite
              ? `Убрать из избранного: ${product.title}`
              : `Добавить в избранное: ${product.title}`
          }
        >
          {favorite ? "♥" : "♡"}
        </button>

        <div className="product-card-body">
          <div className="product-card-meta">
            <span className="category-chip">
              {getCategoryLabel(product.category)}
            </span>

            {product.discountPercent > 0 && (
              <span className="discount-chip">−{product.discountPercent}%</span>
            )}
          </div>

          <h3>
            <Link to={`/catalog/${product.id}`}>{product.title}</Link>
          </h3>

          <p className="product-description">{product.description}</p>

          <div className="product-price">
            {product.discountPercent > 0 && (
              <del className="old-price">{formatPrice(product.price)}</del>
            )}

            <strong>{formatPrice(finalPrice)}</strong>
          </div>

          <p
            className={`availability ${
              product.isAvailable ? "available" : "unavailable"
            }`}
          >
            {product.isAvailable ? "В наличии" : "Нет в наличии"}
          </p>

          <div className="card-actions">
            <Link
              className="button button-outline"
              to={`/catalog/${product.id}`}
            >
              Подробнее
            </Link>

            <button
              type="button"
              className="button button-primary"
              disabled={!product.isAvailable}
              onClick={() => addToCart(product.id)}
            >
              В корзину
            </button>
          </div>
        </div>
      </article>

      <FavoritePopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </>
  );
}

export default ProductCard;
