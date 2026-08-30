import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productSlice';
import { addToCart } from '../features/cart/cartSlice';

import Header from '../components/Header';
import ImageSlider from '../components/ImageSlider';
// Импорт размеров обязателен!
import { sizes } from '../services/api'; 

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // --- ВСЕ ХУКИ ВЫЗЫВАЮТСЯ СРАЗУ, БЕЗ УСЛОВИЙ ---
  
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

  // --- ЛОГИКА ОТРИСОВКИ (УСЛОВИЯ ТОЛЬКО ЗДЕСЬ, В JSX) ---

  // 1. Если товара нет И идет загрузка -> показываем лоадер
  if (!product && isLoading) {
    return (
      <div style={{ padding: '20px' }}>
        <Header />
        <p>Загрузка товара...</p>
      </div>
    );
  }

  // 2. Если товар не найден (загрузка закончилась, а товара нет)
  if (!product) {
    return (
      <div style={{ padding: '20px' }}>
        <Header />
        <h2 style={{ color: '#ff4d4d' }}>Товар не найден</h2>
        <button 
          onClick={() => navigate('/')} 
          style={{ padding: '10px 20px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Вернуться в каталог
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      <Header />
      
      <button
        onClick={() => navigate('/')}
        style={{ marginBottom: '20px', padding: '8px 16px', cursor: 'pointer', background: 'transparent', border: '1px solid #ccc', borderRadius: '4px' }}
      >
        ← Назад в каталог
      </button>

      <h1 style={{ marginBottom: '5px' }}>{product.name}</h1>
      <p style={{ color: '#666', marginBottom: '20px', fontSize: '18px' }}>{product.brand}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
        
        {/* ЛЕВАЯ КОЛОНКА */}
        <div style={{ flex: '1', minWidth: '300px' }}>
          {images.length > 0 ? (
            <ImageSlider images={images} initialIndex={0} />
          ) : (
            <div style={{ width: '100%', height: '400px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', color: '#999' }}>
              Нет изображений
            </div>
          )}

          <div style={{ marginTop: '30px' }}>
            <h3 style={{ marginBottom: '15px' }}>Выберите цвет</h3>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {product.colors.map((color) => {
                const isSelected = color.id === selectedColorId;
                return (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColorId(color.id)}
                    style={{
                      width: '60px',
                      height: '60px',
                      border: isSelected ? '3px solid #007bff' : '2px solid #e0e0e0',
                      backgroundColor: '#fff',
                      cursor: 'pointer',
                      padding: '0',
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: '6px',
                      boxShadow: isSelected ? '0 0 8px rgba(0,123,255,0.3)' : 'none'
                    }}
                  >
                    <span style={{ 
                      position: 'absolute', 
                      top: '50%', 
                      left: '50%', 
                      transform: 'translate(-50%, -50%)', 
                      color: '#333', 
                      fontSize: '11px', 
                      fontWeight: 'bold'
                    }}>
                      {color.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <h3 style={{ marginTop: '30px', marginBottom: '15px' }}>Выберите размер</h3>
            
            {availableSizeIds.length === 0 ? (
              <p style={{ color: 'red', fontWeight: 'bold' }}>Для этого цвета нет доступных размеров.</p>
            ) : (
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {availableSizeIds.map((sizeId) => {
                  const sizeObj = sizes.find((s) => s.id === sizeId);
                  const label = sizeObj ? `${sizeObj.name} (#${sizeObj.number})` : `Size ${sizeId}`;
                  const isSizeSelected = sizeId === selectedSizeId;

                  return (
                    <button
                      key={sizeId}
                      onClick={() => setSelectedSizeId(sizeId)}
                      disabled={!currentColor?.sizes.includes(sizeId)}
                      style={{
                        padding: '12px 18px',
                        border: isSizeSelected ? '2px solid #007bff' : '1px solid #ddd',
                        backgroundColor: isSizeSelected ? '#e6f7ff' : '#fff',
                        color: isSizeSelected ? '#0056b3' : '#333',
                        cursor: currentColor?.sizes.includes(sizeId) ? 'pointer' : 'not-allowed',
                        opacity: currentColor?.sizes.includes(sizeId) ? 1 : 0.5,
                        borderRadius: '4px',
                        fontWeight: isSizeSelected ? 'bold' : 'normal'
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Блок цены и кнопки */}
            {currentColor && (
              <div style={{ marginTop: '40px', padding: '20px', background: '#f9f9f9', borderRadius: '8px', borderLeft: '5px solid #007bff' }}>
                <h3>Цена: {Number(currentColor.price).toFixed(2)} ₽</h3>
                
                <button
                  onClick={handleAddToCart}
                  disabled={!selectedSizeId}
                  style={{
                    width: '100%',
                    padding: '16px',
                    backgroundColor: !selectedSizeId ? '#ccc' : '#007bff',
                    color: '#fff',
                    border: 'none',
                    fontSize: '18px',
                    cursor: !selectedSizeId ? 'not-allowed' : 'pointer',
                    borderRadius: '6px',
                    opacity: !selectedSizeId ? 0.7 : 1
                  }}
                >
                  {!selectedSizeId ? 'Выберите размер, чтобы добавить' : 'Добавить в корзину'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ПРАВАЯ КОЛОНКА */}
        <div style={{ flex: '1', minWidth: '350px' }}>
          <h3>Описание товара</h3>
          <p style={{ lineHeight: '1.6', color: '#444' }}>
            {currentColor?.description || 'Описание для этой конфигурации отсутствует.'}
          </p>
          
          <div style={{ marginTop: '30px', padding: '15px', background: '#fafafa', borderRadius: '6px' }}>
            <h4 style={{ margin: '0 0 10px 0' }}>Характеристики:</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ margin: '8px 0', fontSize: '14px' }}><strong>Бренд:</strong> {product.brand}</li>
              <li style={{ margin: '8px 0', fontSize: '14px' }}><strong>Материал:</strong> Хлопок 100%</li>
              <li style={{ margin: '8px 0', fontSize: '14px' }}><strong>Уход:</strong> Стирка при 30°C</li>
              <li style={{ margin: '8px 0', fontSize: '14px' }}><strong>Всего цветов:</strong> {product.colors.length}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
