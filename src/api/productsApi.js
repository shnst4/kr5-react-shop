// Отдельный слой получения данных: позже здесь можно подключить настоящий backend.
const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`

export async function getProducts(signal) {
  const response = await fetch(PRODUCTS_URL, { signal })

  if (!response.ok) {
    throw new Error(`Не удалось загрузить напитки (HTTP ${response.status}).`)
  }

  const data = await response.json()
  if (!Array.isArray(data)) {
    throw new Error('Неверный формат данных: ожидался массив напитков.')
  }

  return data
}

export async function getProductById(productId, signal) {
  const allProducts = await getProducts(signal)
  return allProducts.find((drink) => drink.id === Number(productId)) ?? null
}
