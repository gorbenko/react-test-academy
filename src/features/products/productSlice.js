import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../../services/api';

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const products = await api.getProducts();
  return products;
});

const initialState = {
  items: [],
  loading: false,
  error: null,
  filters: {
    search: '',
    inStock: false, // "в наличии"
    sort: 'asc', // asc | desc
  },
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.filters.search = action.payload;
    },
    toggleInStock: (state) => {
      state.filters.inStock = !state.filters.inStock;
    },
    setSort: (state, action) => {
      state.filters.sort = action.payload; // 'asc' | 'desc'
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, error) => {
        state.loading = false;
        state.error = error.error.message;
      });
  },
});

export const { setSearch, toggleInStock, setSort } = productsSlice.actions;
export default productsSlice.reducer;