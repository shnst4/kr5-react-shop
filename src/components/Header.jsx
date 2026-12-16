import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

function Header() {
  const { cartCount } = useCart();
  const { favoritesCount } = useFavorites();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="logo" to="/">
          Напиточная
        </Link>

        <nav className="site-nav" aria-label="Главная навигация">
          <NavLink end to="/">
            Главная
          </NavLink>
          <NavLink to="/catalog">Каталог</NavLink>

          <NavLink to="/favorites">
            Избранное <span className="cart-badge">{favoritesCount}</span>
          </NavLink>

          <NavLink to="/cart">
            Корзина <span className="cart-badge">{cartCount}</span>
          </NavLink>

          <NavLink to="/order">Заказ</NavLink>
          <NavLink to="/contacts">Контакты</NavLink>
        </nav>

        <button className="theme-toggle" type="button" onClick={toggleTheme}>
          {theme === "dark" ? "Светлая" : "Тёмная"}
        </button>
      </div>
    </header>
  );
}

export default Header;
