# Напиточная - КР №5 (React + Vite)

**Тема:** Компонентная frontend-разработка на React с подготовкой к подключению backend API.
**Проект:** учебный интернет-магазин напитков, продолжающий КР №4 «Напиточная».

## Структура проекта

- `src/main.jsx` подключение React, BrowserRouter и контекстов.
- `src/App.jsx` общий макет и маршруты.
- `src/components/` Header, Footer, ProductCard, ProductList, CatalogControls, FormField, StatusPanel.
- `src/pages/` компоненты страниц.
- `src/context/CartContext.jsx` состояние корзины и синхронизация с localStorage.
- `src/context/ThemeContext.jsx` переключение тёмной/светлой темы.
- `src/hooks/useProducts.js` загрузка каталога через `useEffect`.
- `src/api/productsApi.js` отдельный API/mock-слой с `getProducts()` и `getProductById()`.
- `src/utils/` расчёт скидок, сортировка, валидация, работа с localStorage.
- `src/App.css`, `src/index.css` оформление и адаптивность.
