import React, { useEffect, useState } from 'react'
import Carousel from './Carousel.jsx'
import ProductGrid from './ProductGrid.jsx'

export default function Home(){
  const [products, setProducts] = useState([])

  useEffect(()=>{
    fetch('/products.json')
      .then(r=>r.json())
      .then(setProducts)
      .catch(()=>setProducts([]))
  },[])

  const topOffers = products.slice(0,6)
  const mobiles = products.filter(p=> p.category==='mobiles').slice(0,6)
  const electronics = products.filter(p=> p.category==='electronics').slice(0,6)

  return (
    <div>
      <Carousel />

      <section className="product-row">
        <div className="row-title">Top Offers</div>
        <div className="offers">
          {topOffers.map(p=> (
            <div key={p.id} className="offer-card">
              <img src={p.image} alt={p.title} style={{width:'100%',height:120,objectFit:'contain'}}/>
              <div style={{fontWeight:600}}>{p.title}</div>
              <div style={{color:'#388e3c'}}>₹{p.price}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="product-row">
        <div className="row-title">Mobiles</div>
        <ProductGrid products={mobiles} />
      </section>

      <section className="product-row">
        <div className="row-title">Electronics</div>
        <ProductGrid products={electronics} />
      </section>
    </div>
  )
}
