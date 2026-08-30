import React from 'react'
import { Route, Routes } from "react-router-dom";
import CatalogPage from "./pages/CatalogPage"
import { Item } from './pages/Item';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CatalogPage />} />
      <Route path="/item/:id" element={<Item />} />
    </Routes>
  )
}
