import { Link } from "react-router-dom";
import ProductList from "../components/ProductList.jsx";
import StatusPanel from "../components/StatusPanel.jsx";

function HomePage({ products, isLoading, error, reload }) {
  const popular = [1, 3, 10]
    .map((id) => products.find((drink) => drink.id === id))
    .filter(Boolean);

  return (
    <>
      <section className="hero-panel">
        <div className="hero-eyebrow">НАПИТКИ С ХАРАКТЕРОМ</div>

        <h1>Пусть каждый глоток будет особенным.</h1>

        <p>
          Кофе, коктейли, смузи и согревающие напитки — выбирай настроение
          вместе с «Напиточной».
        </p>

        <Link className="button button-hero" to="/catalog">
          Смотреть каталог
        </Link>
        <img
          className="hero-person"
          src={`${import.meta.env.BASE_URL}img/hero_man.png`}
          alt=""
          aria-hidden="true"
        />
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ВЫБОР НАПИТОЧНОЙ</p>
            <h2>Популярные напитки</h2>
          </div>

          <Link className="text-link" to="/catalog">
            Все 10 напитков →
          </Link>
        </div>

        <StatusPanel isLoading={isLoading} error={error} onRetry={reload} />

        {!isLoading && !error && <ProductList products={popular} />}
      </section>
    </>
  );
}

export default HomePage;
