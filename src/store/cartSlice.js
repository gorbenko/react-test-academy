import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // массив товаров в корзине
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      // action.payload — это добавляемый товар (объект)
      state.items.push(action.payload);
    },
    removeFromCart: (state, action) => {
      const { id } = action.payload; // удаляем по id
      state.items = state.items.filter(item => item.id !== id);
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;