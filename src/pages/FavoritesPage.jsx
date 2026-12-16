import { Link } from "react-router-dom";
import ProductList from "../components/ProductList.jsx";
import StatusPanel from "../components/StatusPanel.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";

function FavoritesPage({ products, isLoading, error, reload }) {
  const { favoriteIds } = useFavorites();

  const favoriteProducts = products.filter((drink) =>
    favoriteIds.includes(drink.id),
  );

  return (
    <section className="content-section">
      <div className="page-heading">
        <p className="eyebrow">ТВОЙ ВЫБОР</p>
        <h1>Избранные напитки</h1>
        <p>Сохраняй любимые напитки, чтобы легко находить их снова.</p>
      </div>

      <StatusPanel isLoading={isLoading} error={error} onRetry={reload} />

      {!isLoading &&
        !error &&
        (favoriteProducts.length === 0 ? (
          <div className="empty-state">
            <p>В избранном пока нет напитков.</p>

            <Link className="button button-primary" to="/catalog">
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <>
            <p className="products-count">
              Избранных напитков: <strong>{favoriteProducts.length}</strong>
            </p>

            <ProductList products={favoriteProducts} />
          </>
        ))}
    </section>
  );
}

export default FavoritesPage;
