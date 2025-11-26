import React, { useState } from 'react'
import { useAuth } from './AuthContext.jsx'

export default function Signup(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')
  const {signup} = useAuth()

  function onSubmit(e){
    e.preventDefault()
    setError('')
    if(!name || !email || !password){setError('Please fill all fields');return}
    try{ signup({name,email,password}) }catch(err){ setError(err.message) }
  }

  return (
    <div style={{maxWidth:420,margin:'20px auto',background:'white',padding:12,borderRadius:6}}>
      <h2>Signup</h2>
      {error && <div style={{color:'red'}}>{error}</div>}
      <form onSubmit={onSubmit} style={{display:'grid',gap:8}}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit" style={{background:'#2874f0',color:'white',padding:8,border:'none'}}>Signup</button>
      </form>
    </div>
  )
}
