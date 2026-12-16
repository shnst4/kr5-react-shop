export const CATEGORY_LABELS = {
  coffee: 'Кофе',
  cocktails: 'Коктейли',
  cold: 'Холодные напитки',
  hot: 'Горячие напитки',
}

export function getCategoryLabel(category) {
  return CATEGORY_LABELS[category] || 'Другие напитки'
}

export function getFinalPrice(product) {
  const discount = Number(product.discountPercent) || 0
  return Math.round((product.price * (100 - discount) / 100) * 100) / 100
}

export function formatPrice(price) {
  return `${new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 }).format(price)} руб.`
}

export function sortProducts(products, sortOrder) {
  const result = [...products]

  if (sortOrder === 'price-asc') {
    result.sort((a, b) => getFinalPrice(a) - getFinalPrice(b))
  } else if (sortOrder === 'price-desc') {
    result.sort((a, b) => getFinalPrice(b) - getFinalPrice(a))
  } else if (sortOrder === 'title') {
    result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  }

  return result
}
