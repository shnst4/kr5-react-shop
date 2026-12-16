import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import OrderPage from "./pages/OrderPage.jsx";
import ContactsPage from "./pages/ContactsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { useProducts } from "./hooks/useProducts.js";
import "./App.css";
import "./features.css";

function App() {
  const { products, isLoading, error, reload } = useProducts();

  const catalogData = { products, isLoading, error, reload };

  return (
    <div className="app-shell">
      <Header />

      <main id="main-content" className="page-container">
        <Routes>
          <Route path="/" element={<HomePage {...catalogData} />} />

          <Route path="/catalog" element={<CatalogPage {...catalogData} />} />

          <Route
            path="/favorites"
            element={<FavoritesPage {...catalogData} />}
          />

          <Route path="/catalog/:productId" element={<ProductPage />} />

          <Route path="/cart" element={<CartPage {...catalogData} />} />

          <Route path="/order" element={<OrderPage products={products} />} />

          <Route path="/contacts" element={<ContactsPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
