import React, { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ProductGrid from './ProductGrid.jsx'

function useQuery(){
  return new URLSearchParams(useLocation().search)
}

export default function Search(){
  const q = useQuery().get('q') || ''
  const [products, setProducts] = useState([])

  useEffect(()=>{
    fetch('/products.json').then(r=>r.json()).then(setProducts).catch(()=>setProducts([]))
  },[])

  const results = useMemo(()=>{
    const term = q.trim().toLowerCase()
    if(!term) return []
    return products.filter(p=> p.title.toLowerCase().includes(term) || (p.description||'').toLowerCase().includes(term))
  },[products,q])

  return (
    <div>
      <div className="page-title">Search results for "{q}"</div>
      {q.trim()==='' ? <div className="empty">Type in the search box to find products.</div> : <ProductGrid products={results} />}
    </div>
  )
}
