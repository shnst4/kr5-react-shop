import { CATEGORY_LABELS } from '../utils/productUtils.js'

function CatalogControls({ searchQuery, onSearchChange, category, onCategoryChange, sortOrder, onSortChange, onReset }) {
  return (
    <div className="catalog-controls">
      <div className="control-field control-search">
        <label htmlFor="catalog-search">Поиск по названию</label>
        <input id="catalog-search" type="search" value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} placeholder="Например, цикорий" />
      </div>
      <div className="control-field">
        <label htmlFor="catalog-category">Категория</label>
        <select id="catalog-category" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="all">Все напитки</option>
          {Object.entries(CATEGORY_LABELS).map(([code, name]) => (
            <option key={code} value={code}>{name}</option>
          ))}
        </select>
      </div>
      <div className="control-field">
        <label htmlFor="catalog-sort">Сортировка</label>
        <select id="catalog-sort" value={sortOrder} onChange={(event) => onSortChange(event.target.value)}>
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title">По названию</option>
        </select>
      </div>
      <button className="button button-outline reset-button" type="button" onClick={onReset}>Сбросить</button>
    </div>
  )
}

export default CatalogControls
