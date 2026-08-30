import { createSelector } from '@reduxjs/toolkit';

export const getTotalCount = createSelector(
  (state) => state.cart,
  (cart) => cart.reduce((sum, item) => sum + (item.quantity || 1), 0)
);

export const getTotalPrice = createSelector(
  (state) => state.cart,
  (cart) =>
    cart.reduce((sum, item) => {
      return sum + (Number(item.price || 0) * (item.quantity || 1));
    }, 0)
);
