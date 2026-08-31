import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../features/products/productSlice';
import { Link } from 'react-router-dom';
import { updateQuantity, removeItem } from '../../features/cart/cartSlice';
import Header from '../../components/Header';
import { sizes } from '../../services/api';
import styles from './CartPage.module.css';

const CartPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const products = useSelector((state) => state.products.items);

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
    return (
      <div className={styles.container}>
        <Header />
        <p>Загрузка данных товаров...</p>
      </div>
    );
  }

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + (Number(item.price || 0) * item.quantity), 0);
  };

  const totalPrice = calculateTotal();

  if (cart.length === 0) {
    return (
      <div className={styles.emptyState}>
        <Header />
        <h2 className={styles.emptyTitle}>Ваша корзина пуста</h2>
        <p>Вернитесь в каталог и добавьте товары.</p>
        <Link to="/" className={styles.btn + ' ' + styles.btnCatalog}>
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Header />
      <h2 className={styles.pageTitle}>Корзина</h2>

      <table className={styles.tableWrapper}>
        <thead>
          <tr className={styles.tableHeader}>
            <th className={`${styles.thCell}`}>Товар</th>
            <th className={`${styles.thCell} ${styles.tdMiddle}`}>Цвет</th>
            <th className={`${styles.thCell} ${styles.tdMiddle}`}>Размер</th>
            <th className={`${styles.thCell} ${styles.thPrice}`}>Цена за шт.</th>
            <th className={`${styles.thCell} ${styles.thQuantity}`}>Кол-во</th>
            <th className={`${styles.thCell} ${styles.thTotal}`}>Сумма</th>
            <th className={styles.thAction}></th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item, index) => {
            const product = products.find((p) => p.id === item.productId);
            const colorObj = product ? product.colors.find((c) => c.id === item.colorId) : null;
            const sizeDisplay = getSizeName(item.sizeId);
            const lineTotal = Number(item.price) * item.quantity;

            return (
              <tr key={`${item.productId}-${item.colorId}-${item.sizeId}`} className={styles.trRow}>
                <td className={`${styles.tdCell}`}>
                  {product ? (
                    <div className={styles.productInfo}>
                      <span className={styles.productName}>{product.name}</span>
                      {colorObj && colorObj.images.length > 0 && (
                        <img
                          src={colorObj.images[0]}
                          alt={product.name}
                          className={styles.productImage}
                        />
                      )}
                      <span className={styles.productBrand}>{product.brand}</span>
                    </div>
                  ) : (
                    <span className={styles.removedMessage}>Товар удален из каталога</span>
                  )}
                </td>
                <td className={`${styles.tdCell} ${styles.tdMiddle}`}>
                  {colorObj ? colorObj.name : 'Нет данных'}
                </td>
                <td className={`${styles.tdCell} ${styles.tdMiddle}`}>
                  {sizeDisplay}
                </td>
                <td className={`${styles.tdCell} ${styles.tdRight}`}>
                  {Number(item.price).toFixed(2)} ₽
                </td>
                <td className={`${styles.tdCell} ${styles.tdMiddle}`}>
                  <div className={styles.quantityControl}>
                    <button
                      className={styles.qtyButton}
                      onClick={() => dispatch(updateQuantity({ index, quantity: item.quantity - 1 }))}
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>
                    <span className={styles.qtyValue}>{item.quantity}</span>
                    <button
                      className={styles.qtyButton}
                      onClick={() => dispatch(updateQuantity({ index, quantity: item.quantity + 1 }))}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className={`${styles.tdCell} ${styles.tdRight} ${styles.tdTotal}`}>
                  {lineTotal.toFixed(2)} ₽
                </td>
                <td className={styles.tdAction}>
                  <button
                    className={styles.btn + ' ' + styles.btnRemove}
                    onClick={() => dispatch(removeItem(index))}
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className={styles.totalRow}>
            <td colSpan="5" className={styles.totalLabel}>
              Итого:
            </td>
            <td colSpan="2" className={styles.totalValue}>
              {totalPrice.toFixed(2)} ₽
            </td>
          </tr>
        </tfoot>
      </table>

      <div className={styles.actions}>
        <Link to="/" className={styles.btn + ' ' + styles.btnCatalog}>
          Продолжить покупки
        </Link>
        <button className={styles.btn + ' ' + styles.btnOrder}>
          Оформить заказ
        </button>
      </div>
    </div>
  );
};

export default CartPage;
