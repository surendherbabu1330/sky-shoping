import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from './CartContext.jsx'
import { useAuth } from './AuthContext.jsx'

export default function Navbar(){
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const {cart} = useCart()
  const {user, logout} = useAuth()

  function onSearch(e){
    e.preventDefault()
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <nav className="navbar">
      <div className="logo"><Link to="/">Sky Shoping</Link></div>

      <form className="search" onSubmit={onSearch}>
        <input placeholder="Search for products, brands and more" value={q} onChange={e=>setQ(e.target.value)}/>
        <button type="submit">Search</button>
      </form>

      <div className="nav-right">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart <span className="cart-badge">{cart.length}</span></Link>
        {user ? (
          <>
            <span>Hello, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  )
}
