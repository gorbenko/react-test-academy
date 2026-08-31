import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../features/products/productSlice';
import { addToCart } from '../../features/cart/cartSlice';

import Header from '../../components/Header';
import ImageSlider from '../../components/ImageSlider';
import { sizes } from '../../services/api';
import styles from './ProductPage.module.css';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Данные из стора
  const products = useSelector((state) => state.products.items);
  const isLoading = useSelector((state) => state.products.loading);

  // Локальное состояние выбора
  const [selectedColorId, setSelectedColorId] = useState(null);
  const [selectedSizeId, setSelectedSizeId] = useState(null);

  // Находим товар (может быть undefined, если еще не загрузился или не найден)
  const product = products.find((p) => String(p.id) === String(id));

  // Эффект загрузки: срабатывает всегда, когда компонент монтируется
  useEffect(() => {
    // Если товаров еще нет в сторе, пытаемся их загрузить
    if (!products.length) {
      dispatch(fetchProducts());
    }

    // При первом рендере выбираем первый цвет, если товар уже есть
    if (product && product.colors.length > 0 && !selectedColorId) {
      setSelectedColorId(product.colors[0].id);
    }
  }, [dispatch, products, product, selectedColorId]);

  // Получаем текущий выбранный цвет (может быть null, если цвет не выбран)
  const currentColor = product ? product.colors.find((c) => c.id === selectedColorId) : null;

  // Доступные размеры для текущего цвета
  const availableSizeIds = currentColor ? currentColor.sizes : [];

  // Изображения для слайдера
  const images = currentColor?.images || [];

  const handleAddToCart = () => {
    if (!selectedColorId || !selectedSizeId) {
      alert('Пожалуйста, выберите цвет и размер.');
      return;
    }

    const colorObj = product.colors.find((c) => c.id === selectedColorId);

    dispatch(
      addToCart({
        productId: product.id,
        colorId: selectedColorId,
        sizeId: selectedSizeId,
        price: Number(colorObj.price),
      })
    );
    alert('Товар успешно добавлен в корзину!');
  };

  // 1. Если товара нет И идет загрузка -> показываем лоадер
  if (!product && isLoading) {
    return (
      <div className={styles.container}>
        <Header />
        <p>Загрузка товара...</p>
      </div>
    );
  }

  // 2. Если товар не найден (загрузка закончилась, а товара нет)
  if (!product) {
    return (
      <div className={styles.container}>
        <Header />
        <h2 style={{ color: '#ff4d4d' }}>Товар не найден</h2>
        <button
          onClick={() => navigate('/')}
          className={styles.backButton}
        >
          Вернуться в каталог
        </button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Header />

      <button
        onClick={() => navigate('/')}
        className={styles.backButton}
      >
        ← Назад в каталог
      </button>

      <header className={styles.productHeader}>
        <h1 className={styles.productName}>{product.name}</h1>
        <p className={styles.productBrand}>{product.brand}</p>
      </header>

      <div className={styles.layoutGrid}>
        {/* ЛЕВАЯ КОЛОНКА */}
        <div className={styles.leftColumn}>
          {images.length > 0 ? (
            <ImageSlider images={images} initialIndex={0} />
          ) : (
            <div className={styles.imagePlaceholder}>
              Нет изображений
            </div>
          )}

          <div style={{ marginTop: '30px' }}>
            <h3 className={styles.colorSelectorTitle}>Выберите цвет</h3>
            <div className={styles.colorButtons}>
              {product.colors.map((color) => {
                const isSelected = color.id === selectedColorId;
                return (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColorId(color.id)}
                    className={`${styles.colorButton} ${isSelected ? styles.selected : ''}`}
                    aria-selected={isSelected}
                  >
                    <span className={styles.colorLabel}>
                      {color.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <h3 className={styles.sizeSelectorTitle}>Выберите размер</h3>

            {availableSizeIds.length === 0 ? (
              <p className={styles.noSizesMessage}>
                Для этого цвета нет доступных размеров.
              </p>
            ) : (
              <div className={styles.sizeButtons}>
                {availableSizeIds.map((sizeId) => {
                  const sizeObj = sizes.find((s) => s.id === sizeId);
                  const label = sizeObj ? `${sizeObj.name} (#${sizeObj.number})` : `Size ${sizeId}`;
                  const isSizeSelected = sizeId === selectedSizeId;
                  const isAvailable = currentColor?.sizes.includes(sizeId);

                  return (
                    <button
                      key={sizeId}
                      onClick={() => setSelectedSizeId(sizeId)}
                      disabled={!isAvailable}
                      className={`${styles.sizeButton} ${isSizeSelected ? styles.selected : ''}`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Блок цены и кнопки */}
            {currentColor && (
              <div className={styles.priceBlock}>
                <h3 className={styles.priceValue}>
                  Цена: {Number(currentColor.price).toFixed(2)} ₽
                </h3>

                <button
                  onClick={handleAddToCart}
                  disabled={!selectedSizeId}
                  className={styles.addToCartButton}
                >
                  <span>
                    {!selectedSizeId
                      ? 'Выберите размер, чтобы добавить'
                      : 'Добавить в корзину'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className={styles.rightColumn}>
          <h3>Описание товара</h3>
          <p className={styles.descriptionText}>
            {currentColor?.description || 'Описание для этой конфигурации отсутствует.'}
          </p>

          <div className={styles.specsBlock}>
            <h4 style={{ margin: '0 0 10px 0' }}>Характеристики:</h4>
            <ul className={styles.specsList}>
              <li className={styles.specsItem}>
                <span className={styles.specsLabel}>Бренд:</span>{' '}
                {product.brand}
              </li>
              <li className={styles.specsItem}>
                <span className={styles.specsLabel}>Всего цветов:</span>{' '}
                {product.colors.length}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
