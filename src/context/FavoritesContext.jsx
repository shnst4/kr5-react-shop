import { createContext, useContext, useEffect, useState } from "react";
import { readStorage, saveStorage } from "../utils/storage.js";

const FavoritesContext = createContext(null);
const FAVORITES_KEY = "napitochnaya-favorites";

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(() => {
    const saved = readStorage(FAVORITES_KEY, []);

    return Array.isArray(saved)
      ? [...new Set(saved.filter((id) => Number.isInteger(id)))]
      : [];
  });

  useEffect(() => {
    saveStorage(FAVORITES_KEY, favoriteIds);
  }, [favoriteIds]);

  function toggleFavorite(productId) {
    setFavoriteIds((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId],
    );
  }

  function isFavorite(productId) {
    return favoriteIds.includes(productId);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        favoritesCount: favoriteIds.length,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites нужно использовать внутри FavoritesProvider");
  }

  return context;
}
