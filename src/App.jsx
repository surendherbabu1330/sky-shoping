import React from "react"
import { Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar.jsx"
import Home from "./components/Home.jsx"
import Products from "./components/Products.jsx"
import ProductDetails from "./components/ProductDetails.jsx"
import CartPage from "./components/CartPage.jsx"   
import Login from "./components/Login.jsx"
import Signup from "./components/Signup.jsx"

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  )
}
