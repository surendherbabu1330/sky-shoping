import React, { useEffect, useMemo, useState } from 'react'
import ProductGrid from './ProductGrid.jsx'

export default function Products(){
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

 useEffect(() => {
  const loadProducts = async () => {
    const res = await fetch('/products.json');
    const data = await res.json();
    setProducts(data);
  };
  loadProducts();
}, []);

  const categories = useMemo(()=>['all', ...Array.from(new Set(products.map(p=>p.category)))], [products])

  const filtered = useMemo(()=>{
    let res = [...products]
    if(category!=='all') res = res.filter(p=>p.category===category)
    if(maxPrice) res = res.filter(p=> p.price <= Number(maxPrice))
    if(sort==='low') res.sort((a,b)=>a.price-b.price)
    if(sort==='high') res.sort((a,b)=>b.price-a.price)
    return res
  },[products, category, sort, maxPrice])

  return (
    <div>
      <div className="page-title">All Products</div>
      <div className="filters">
        <select className="filter-select" value={category} onChange={e=>setCategory(e.target.value)}>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="filter-select" value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
        <input className="filter-select" placeholder="Max price" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} />
      </div>

      <ProductGrid products={filtered} />
    </div>
  )
}
