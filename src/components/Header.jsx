import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getTotalCount, getTotalPrice } from '../features/cart/cartSelectors'; // см. ниже

const Header = () => {
  const totalCount = useSelector(getTotalCount);
  const totalPrice = useSelector(getTotalPrice);

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <h1>Мини‑каталог</h1>
      <Link
        to="/cart"
        style={{
          padding: '8px 16px',
          backgroundColor: '#007bff',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: '4px',
        }}
      >
        Корзина ({totalCount}) — {totalPrice.toFixed(2)} ₽
      </Link>
    </header>
  );
};

export default Header;
