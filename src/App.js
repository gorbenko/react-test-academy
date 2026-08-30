import React from 'react'
import { Route, Routes } from "react-router-dom";
import CatalogPage from "./pages/CatalogPage"
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import { Item } from './pages/Item';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CatalogPage />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/cart" element={<CartPage />} />
    </Routes>
  )
}
