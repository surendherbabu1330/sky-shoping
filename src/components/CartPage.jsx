import React from 'react'
import { useCart } from './CartContext.jsx'

export default function CartPage(){
  const {cart, updateQty, removeFromCart, total} = useCart()

  if(cart.length===0) return <div className="empty">Your cart is empty</div>

  let alerti = ()=>{
    alert("Your order confirm")
  }

  return (
    <div>
      <div className="page-title">Your Cart</div>
      <div style={{display:'grid',gap:12}}>
        {cart.map(item=> (
          <div key={item.id} style={{display:'flex',gap:12,background:'white',padding:12,borderRadius:6,alignItems:'center'}}>
            <img src={item.image} alt={item.title} style={{width:120,height:80,objectFit:'contain'}}/>
            <div style={{flex:1}}>
              <div style={{fontWeight:700}}>{item.title}</div>
              <div>Price: ₹{item.price}</div>
              <div style={{marginTop:8}}>
                <button onClick={()=>updateQty(item.id,item.qty-1)}>-</button>
                <span style={{padding:'0 8px'}}>{item.qty}</span>
                <button onClick={()=>updateQty(item.id,item.qty+1)}>+</button>
                <button onClick={()=>removeFromCart(item.id)} style={{marginLeft:12}}>Remove</button>
              </div>
            </div>
            <div style={{fontWeight:700}}>₹{item.price * item.qty}</div>
          </div>
        ))}
      </div>

      <div style={{marginTop:12,background:'white',padding:12,borderRadius:6}}>
        <div style={{fontSize:18,fontWeight:700}}>Total: ₹{total}</div>
        <button style={{marginTop:8,padding:'8px 12px',background:'#388e3c',color:'white',border:'none',borderRadius:4}} onClick={alerti}>Proceed to Checkout</button>
      </div>
    </div>
  )
}
