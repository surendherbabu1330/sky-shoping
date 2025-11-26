import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from './CartContext.jsx'
import ProductGrid from './ProductGrid.jsx'

export default function ProductDetails(){
  const {id} = useParams()
  const [product, setProduct] = useState(null)
  const [all, setAll] = useState([])
  const {addToCart} = useCart()

  useEffect(()=>{
    fetch('/products.json').then(r=>r.json()).then(data=>{
      setAll(data)
      const found = data.find(p=> String(p.id) === String(id))
      setProduct(found)
    })
  },[id])

  if(!product) return <div className="empty">Product not found</div>

  const related = all.filter(p=> p.category===product.category && p.id!==product.id).slice(0,4)

  return (
    <div>
      <div style={{display:'flex',gap:20,alignItems:'flex-start',marginBottom:20}}>
        <div style={{flex:'0 0 400px',background:'white',padding:12,borderRadius:6}}>
          <img src={product.image} alt={product.title} style={{width:'100%',height:350,objectFit:'contain'}} />
        </div>
        <div style={{flex:1,background:'white',padding:12,borderRadius:6}}>
          <h2>{product.title}</h2>
          <p style={{color:'#388e3c',fontWeight:700}}>₹{product.price}</p>
          <p>{product.description}</p>
          <button onClick={()=>addToCart(product)} style={{padding:'10px 14px',background:'#2874f0',color:'white',border:'none',borderRadius:4}}>Add to Cart</button>
        </div>
      </div>

      <div>
        <div className="row-title">Related Products</div>
        <ProductGrid products={related} />
      </div>
    </div>
  )
}
