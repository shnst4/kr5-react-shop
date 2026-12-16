import ProductCard from './ProductCard.jsx'

function ProductList({ products }) {
  if (products.length === 0) {
    return <p className="empty-state">Ничего не найдено. Попробуйте изменить поиск или фильтры.</p>
  }

  return (
    <div className="products-grid">
      {products.map((drink) => (
        <ProductCard key={drink.id} product={drink} />
      ))}
    </div>
  )
}

export default ProductList
