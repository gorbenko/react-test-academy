import { createSlice } from '@reduxjs/toolkit';

const loadCartFromStorage = () => {
  try {
    const serialized = localStorage.getItem('cart');
    return serialized ? JSON.parse(serialized) : [];
  } catch (e) {
    console.error('Ошибка чтения корзины из localStorage', e);
    return [];
  }
};

const saveCartToStorage = (cart) => {
  try {
    localStorage.setItem('cart', JSON.stringify(cart));
  } catch (e) {
    console.error('Ошибка сохранения корзины в localStorage', e);
  }
};

const initialState = loadCartFromStorage();

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { productId, colorId, sizeId, price } = action.payload;
      const existingItem = state.find(
        (item) => item.productId === productId && item.colorId === colorId && item.sizeId === sizeId
      );

      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 0) + 1;
      } else {
        state.push({ productId, colorId, sizeId, price, quantity: 1 });
      }

      saveCartToStorage(state);
    },
    updateQuantity: (state, action) => {
      const { index, quantity } = action.payload;
      if (quantity < 1) return;
      state[index].quantity = quantity;
      saveCartToStorage(state);
    },
    removeItem: (state, action) => {
      const index = action.payload;
      state.splice(index, 1);
      saveCartToStorage(state);
    },
    clearCart: (state) => {
      state.length = 0;
      saveCartToStorage(state);
    },
  },
});

export const { addToCart, updateQuantity, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;