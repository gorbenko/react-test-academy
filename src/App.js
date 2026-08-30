import React from 'react'
import { Route, Routes } from "react-router-dom";
import { Catalog } from "./pages/Catalog"
import { Item } from './pages/Item';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Catalog />} />
      <Route path="/item/:id" element={<Item />} />
    </Routes>
  )
}
