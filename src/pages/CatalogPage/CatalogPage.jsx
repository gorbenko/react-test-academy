import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setSearch, toggleInStock, setSort } from '../../features/products/productSlice';
import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import styles from './CatalogPage.module.css';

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

  if (loading) return <div className={styles.container}>Загрузка...</div>;
  if (!items.length && !loading) return <div className={styles.container}>Товары не найдены</div>;

  return (
    <div>
      <Header />
      <main className={styles.container}>
        <h2 className={styles.title}>Каталог товаров</h2>

        {/* Блок фильтров */}
        <div className={styles.filters}>
          {/* Поиск */}
          <input
            type="text"
            placeholder="Поиск по названию..."
            value={filters.search}
            name="filterName"
            onChange={(e) => dispatch(setSearch(e.target.value))}
            className={styles.searchInput}
          />

          {/* Фильтр "в наличии" */}
          <label className={styles.inStockFilter}>
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={() => dispatch(toggleInStock())}
              className={styles.inStockCheckbox}
            />
            Только в наличии
          </label>

          {/* Сортировка */}
          <select
            value={filters.sort}
            onChange={(e) => dispatch(setSort(e.target.value))}
            className={styles.sortSelect}
          >
            <option value="asc">По возрастанию цены</option>
            <option value="desc">По убыванию цены</option>
          </select>
        </div>

        {/* Сетка товаров */}
        <div className={styles.productsGrid}>
          {filteredItems.map((product) => {
            const minPrice = getMinPrice(product);
            
            // Защита от ошибок, если у товара нет цветов или картинок
            const imageSrc = product.colors?.[0]?.images?.[0] || '';

            return (
              <article key={product.id} className={styles.productCard}>
                <img
                  src={imageSrc}
                  alt={product.name}
                  className={styles.productImage}
                />
                
                <div className={styles.productInfo}>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.productPrice}>От {minPrice.toFixed(2)} ₽</p>
                  
                  <Link to={`/product/${product.id}`} className={styles.detailsLink}>
                    <button className={styles.detailsButton}>Подробнее</button>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default CatalogPage;
