import { createSelector } from '@reduxjs/toolkit';

// Вспомогательная функция для получения данных товаров (для расчёта цен)
// Для упрощения в этом примере мы будем передавать цены через пропсы или использовать данные из productsSlice
// Здесь реализуем селекторы только по количеству и сумме, если цены уже есть в корзине.
// Чтобы не усложнять, добавим цену в корзину при добавлении — см. логику в ProductPage.

export const getTotalCount = createSelector(
  (state) => state.cart,
  (cart) => cart.reduce((sum, item) => sum + (item.quantity || 1), 0)
);

export const getTotalPrice = createSelector(
  (state) => state.cart,
  (cart) =>
    cart.reduce((sum, item) => {
      // price хранится в позиции корзины (см. ProductPage)
      return sum + (Number(item.price || 0) * (item.quantity || 1));
    }, 0)
);
