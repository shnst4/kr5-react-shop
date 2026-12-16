import { useEffect, useState } from 'react'
import { getProducts } from '../api/productsApi.js'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [requestNumber, setRequestNumber] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      setIsLoading(true)
      setError('')
      try {
        const data = await getProducts(controller.signal)
        if (!controller.signal.aborted) setProducts(data)
      } catch (err) {
        if (!controller.signal.aborted) {
          setProducts([])
          setError(err.message || 'Ошибка загрузки каталога.')
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [requestNumber])

  function reload() {
    setRequestNumber((number) => number + 1)
  }

  return { products, isLoading, error, reload }
}
