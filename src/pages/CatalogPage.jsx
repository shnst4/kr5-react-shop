import { useState } from 'react'
import CatalogControls from '../components/CatalogControls.jsx'
import ProductList from '../components/ProductList.jsx'
import StatusPanel from '../components/StatusPanel.jsx'
import { sortProducts } from '../utils/productUtils.js'

function CatalogPage({ products, isLoading, error, reload }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sortOrder, setSortOrder] = useState('default')

  const filtered = products.filter((drink) => {
    const matchesSearch = drink.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
    const matchesCategory = category === 'all' || drink.category === category
    return matchesSearch && matchesCategory
  })
  const visibleProducts = sortProducts(filtered, sortOrder)

  function resetFilters() {
    setSearchQuery('')
    setCategory('all')
    setSortOrder('default')
  }

  return (
    <section className="content-section">
      <div className="page-heading">
        <p className="eyebrow">НАЙДИ СВОЙ ВКУС</p>
        <h1>Каталог напитков</h1>
        <p>Ищи любимый вкус, выбирай категорию и сортируй по цене со скидкой.</p>
      </div>
      <CatalogControls
        searchQuery={searchQuery} onSearchChange={setSearchQuery}
        category={category} onCategoryChange={setCategory}
        sortOrder={sortOrder} onSortChange={setSortOrder}
        onReset={resetFilters}
      />
      <StatusPanel isLoading={isLoading} error={error} onRetry={reload} />
      {!isLoading && !error && (
        <>
          <p className="products-count" aria-live="polite">Найдено напитков: <strong>{visibleProducts.length}</strong></p>
          <ProductList products={visibleProducts} />
        </>
      )}
    </section>
  )
}

export default CatalogPage
