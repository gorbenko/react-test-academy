import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setSearch, toggleInStock, setSort } from '../features/products/productSlice';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

const CatalogPage = () => {
  const dispatch = useDispatch();
  const { items, loading, filters } = useSelector((state) => state.products);

  React.useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Вспомогательная функция: минимальная цена среди цветов
  const getMinPrice = (product) =>
    product.colors.reduce(
      (min, c) => Math.min(min, Number(c.price)),
      Infinity
    );

  // Логика фильтрации и сортировки
  const filteredItems = useMemo(() => {
    return items.filter((p) => {
      // Поиск по названию
      if (filters.search && !p.name.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      // Фильтр "в наличии": хотя бы один цвет с хотя бы одним размером
      if (filters.inStock) {
        const hasStock = p.colors.some((c) => c.sizes.length > 0);
        if (!hasStock) return false;
      }
      return true;
    }).sort((a, b) => {
      const minA = getMinPrice(a);
      const minB = getMinPrice(b);
      return filters.sort === 'asc' ? minA - minB : minB - minA;
    });
  }, [items, filters]);

  if (loading) return <div>Загрузка...</div>;
  if (!items.length) return <div>Товары не найдены</div>;

  return (
    <div>
      <Header />
      <div style={{ padding: '20px' }}>
        <h2>Каталог товаров</h2>

        {/* Поиск */}
        <input
          type="text"
          placeholder="Поиск по названию..."
          value={filters.search}
          name="filterName"
          onChange={(e) => dispatch(setSearch(e.target.value))}
          style={{ marginBottom: '16px', padding: '8px', width: '300px' }}
        />

        {/* Фильтр "в наличии" */}
        <label style={{ marginRight: '16px' }}>
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={() => dispatch(toggleInStock())}
          />
          Только в наличии
        </label>

        {/* Сортировка */}
        <select
          value={filters.sort}
          onChange={(e) => dispatch(setSort(e.target.value))}
        >
          <option value="asc">По возрастанию цены</option>
          <option value="desc">По убыванию цены</option>
        </select>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '24px' }}>
          {filteredItems.map((product) => {
            const minPrice = getMinPrice(product);
            return (
              <div
                key={product.id}
                style={{ border: '1px solid #ddd', padding: '12px', borderRadius: '8px' }}
              >
                <img
                  src={product.colors[0].images[0]}
                  alt={product.name}
                  style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '6px' }}
                />
                <h3>{product.name}</h3>
                <p>От {minPrice.toFixed(2)} ₽</p>
                <Link to={`/product/${product.id}`}>
                  <button style={{ padding: '8px 16px' }}>Подробнее</button>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;
