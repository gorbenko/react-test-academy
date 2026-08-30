import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productSlice';
import { Link } from 'react-router-dom';
import { updateQuantity, removeItem } from '../features/cart/cartSlice';
import Header from '../components/Header';
// Импортируем размеры отдельно, чтобы не тянуть весь mockApi внутрь компонента
import { sizes } from '../services/api'; 

const CartPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const products = useSelector((state) => state.products.items);

  // Хелпер: получить название цвета
  const getColorName = (productId, colorId) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return 'Неизвестный цвет';
    const color = product.colors.find((c) => c.id === colorId);
    return color ? color.name : 'Неизвестный цвет';
  };

  // Хелпер: получить название размера
  const getSizeName = (sizeId) => {
    const size = sizes.find((s) => s.id === sizeId);
    return size ? `${size.name} (${size.number})` : 'Размер не найден';
  };

  useEffect(() => {
    // Если товаров в сторе нет вообще -> пытаемся загрузить
    if (!products.length) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products]);

  if (!products.length && cart.length > 0) {
    return <div style={{ padding: '20px' }}><Header /> <p>Загрузка данных товаров...</p></div>;
  }

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + (Number(item.price || 0) * item.quantity), 0);
  };

  const totalPrice = calculateTotal();

  if (cart.length === 0) {
    return (
      <div style={{ padding: '20px' }}>
        <Header />
        <h2>Ваша корзина пуста</h2>
        <p>Вернитесь в каталог и добавьте товары.</p>
        <Link to="/" style={{ padding: '10px 20px', background: '#007bff', color: '#fff', textDecoration: 'none', borderRadius: '4px' }}>Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <Header />
      <h2>Корзина</h2>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', fontFamily: 'Arial, sans-serif' }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #ddd' }}>Товар</th>
            <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #ddd' }}>Цвет</th>
            <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #ddd' }}>Размер</th>
            <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #ddd' }}>Цена за шт.</th>
            <th style={{ padding: '12px', textAlign: 'center', border: '1px solid #ddd' }}>Кол-во</th>
            <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #ddd' }}>Сумма</th>
            <th style={{ padding: '12px', border: '1px solid #ddd' }}></th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item, index) => {
            const product = products.find((p) => p.id === item.productId);
            const colorObj = product ? product.colors.find((c) => c.id === item.colorId) : null;
            const sizeDisplay = getSizeName(item.sizeId);
            const lineTotal = Number(item.price) * item.quantity;

            return (
              <tr key={`${item.productId}-${item.colorId}-${item.sizeId}`} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '12px', verticalAlign: 'top', border: '1px solid #ddd' }}>
                  {product ? (
                    <div>
                      <strong>{product.name}</strong><br />
                      {colorObj && colorObj.images.length > 0 && (
                        <img 
                          src={colorObj.images[0]} 
                          alt={product.name} 
                          style={{ width: '80px', marginTop: '8px', borderRadius: '4px', objectFit: 'cover' }}
                        />
                      )}
                      <br/><small style={{ color: '#666' }}>{product.brand}</small><br/>
                    </div>
                  ) : (
                    <span style={{ color: 'red' }}>Товар удален из каталога</span>
                  )}
                </td>
                <td style={{ padding: '12px', verticalAlign: 'middle', border: '1px solid #ddd' }}>
                  {colorObj ? colorObj.name : 'Нет данных'}
                </td>
                <td style={{ padding: '12px', verticalAlign: 'middle', border: '1px solid #ddd' }}>
                  {sizeDisplay}
                </td>
                <td style={{ padding: '12px', textAlign: 'right', verticalAlign: 'middle', border: '1px solid #ddd' }}>
                  {Number(item.price).toFixed(2)} ₽
                </td>
                <td style={{ padding: '12px', textAlign: 'center', verticalAlign: 'middle', border: '1px solid #ddd' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', width: '100px', margin: '0 auto' }}>
                    <button
                      onClick={() => dispatch(updateQuantity({ index, quantity: item.quantity - 1 }))}
                      disabled={item.quantity <= 1}
                      style={{ 
                        padding: '4px 8px', 
                        cursor: item.quantity > 1 ? 'pointer' : 'not-allowed',
                        opacity: item.quantity > 1 ? 1 : 0.5,
                        border: '1px solid #ccc',
                        background: '#fff'
                      }}
                    >
                      −
                    </button>
                    <span style={{ fontWeight: 'bold', minWidth: '24px', textAlign: 'center' }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => dispatch(updateQuantity({ index, quantity: item.quantity + 1 }))}
                      style={{ 
                        padding: '4px 8px', 
                        cursor: 'pointer',
                        border: '1px solid #ccc',
                        background: '#fff'
                      }}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td style={{ padding: '12px', textAlign: 'right', verticalAlign: 'middle', fontWeight: 'bold', border: '1px solid #ddd' }}>
                  {lineTotal.toFixed(2)} ₽
                </td>
                <td style={{ padding: '12px', verticalAlign: 'middle', border: '1px solid #ddd' }}>
                  <button
                    onClick={() => dispatch(removeItem(index))}
                    style={{ 
                      padding: '8px 12px', 
                      background: '#ff4d4d', 
                      color: '#fff', 
                      border: 'none', 
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="5" style={{ padding: '16px', textAlign: 'right', fontWeight: 'bold', border: '1px solid #ddd' }}>
              Итого:
            </td>
            <td colSpan="2" style={{ padding: '16px', fontWeight: 'bold', fontSize: '1.2rem', color: '#333', border: '1px solid #ddd', textAlign: 'right' }}>
              {totalPrice.toFixed(2)} ₽
            </td>
          </tr>
        </tfoot>
      </table>

      <div style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
        <Link to="/" style={{ padding: '12px 24px', background: '#ccc', color: '#000', textDecoration: 'none', borderRadius: '4px' }}>
          Продолжить покупки
        </Link>
        {/* Кнопка оформления заказа заглушка */}
        <button style={{ padding: '12px 24px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Оформить заказ
        </button>
      </div>
    </div>
  );
};

export default CartPage;
