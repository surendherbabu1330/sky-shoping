import React, { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

export function useCart(){
  return useContext(CartContext)
}

export function CartProvider({children}){
  const [cart, setCart] = useState(()=>{
    try{
      const raw = localStorage.getItem('cart')
      return raw ? JSON.parse(raw) : []
    }catch(e){return []}
  })

  useEffect(()=>{
    localStorage.setItem('cart', JSON.stringify(cart))
  },[cart])

  function addToCart(product){
    setCart(prev=>{
      const found = prev.find(p=>p.id===product.id)
      if(found){
        return prev.map(p=> p.id===product.id ? {...p, qty: p.qty+1} : p)
      }
      return [...prev, {...product, qty:1}]
    })
  }

  function removeFromCart(id){
    setCart(prev=> prev.filter(p=>p.id!==id))
  }

  function updateQty(id, qty){
    if(qty<=0){
      removeFromCart(id)
      return
    }
    setCart(prev=> prev.map(p=> p.id===id ? {...p, qty} : p))
  }

  const total = cart.reduce((s,p)=> s + p.price * p.qty, 0)

  return (
    <CartContext.Provider value={{cart, addToCart, removeFromCart, updateQty, total}}>
      {children}
    </CartContext.Provider>
  )
}
