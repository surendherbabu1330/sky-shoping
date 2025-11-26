import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './CartContext.jsx'

export default function ProductCard({product}){
  const {addToCart} = useCart()
  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />
      </Link>
      <div className="title">{product.title}</div>
      <div className="price">₹{product.price}</div>
      <div className="card-actions">
        <button onClick={()=>addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  )
}
