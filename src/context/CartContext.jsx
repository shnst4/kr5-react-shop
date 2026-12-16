import { createContext, useContext, useEffect, useState } from 'react'
import { readStorage, saveStorage } from '../utils/storage.js'

const CartContext = createContext(null)
const CART_KEY = 'napitochnaya-cart'

export function CartProvider({ children }) {
  const [cartIds, setCartIds] = useState(() => {
    const saved = readStorage(CART_KEY, [])
    return Array.isArray(saved) ? saved.filter((id) => Number.isInteger(id)) : []
  })

  useEffect(() => {
    saveStorage(CART_KEY, cartIds)
  }, [cartIds])

  function addToCart(productId) {
    setCartIds((ids) => [...ids, productId])
  }

  function removeOne(productId) {
    setCartIds((ids) => {
      const index = ids.indexOf(productId)
      if (index === -1) return ids
      const updated = [...ids]
      updated.splice(index, 1)
      return updated
    })
  }

  function clearCart() {
    setCartIds([])
  }

  return (
    <CartContext.Provider value={{ cartIds, cartCount: cartIds.length, addToCart, removeOne, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart нужно использовать внутри CartProvider')
  return context
}
